### Author: Dan Bennett
### Version: v1
### Purpose: Converts PDF bank statements to a clean CSV that DanOS can import directly.

#!/usr/bin/env python3

"""
DanOS Bank Statement Converter
================================
Converts PDF bank statements to a clean CSV that DanOS can import directly.

USAGE:
    pip install pdfplumber
    python convert_statement.py mystatement.pdf
    python convert_statement.py mystatement.pdf -o cleaned.csv

This handles the common case where a bank (e.g. HSBC) only offers PDF exports.
It extracts transaction tables from the PDF, tidies up dates/amounts, and
writes a CSV with exactly the columns DanOS expects: Date, Description, Amount.

NOTE: PDF statement layouts vary a lot between banks. This script uses general
heuristics (looking for date patterns and £ amounts on each line) rather than
a fixed template, so it works reasonably well across different banks but may
need the --debug flag to inspect rows it couldn't parse confidently.
"""


# External Modules
import argparse
import csv
from datetime import datetime
import re
import sys
try:
    import pdfplumber
except ImportError:
    print("ERROR: pdfplumber not installed.")
    print("Run:  pip install pdfplumber")
    sys.exit(1)


# Global Variables
DATE_PATTERNS = [
    (r'(\d{1,2})[/\-](\d{1,2})[/\-](\d{2,4})', 'dmy'),  # 01/03/2025 or 01-03-25
    (r'(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{2,4})', 'dmonthy'),  # 01 Mar 2025
    (r'(\d{4})-(\d{2})-(\d{2})', 'ymd')  # 2025-03-01
]
MONTHS = { 'jan': 1, 'feb': 2, 'mar': 3, 'apr': 4, 'may': 5, 'jun': 6,
    'jul': 7, 'aug': 8, 'sep': 9, 'oct': 10, 'nov': 11, 'dec': 12
}
# Amount pattern: optional minus, optional £, digits with optional comma/decimal
AMOUNT_PATTERN = re.compile(r'-?£?\s?-?\d[\d,]*\.\d{2}')
# Words that mark a line as a balance/header/footer row to skip
SKIP_KEYWORDS = [
    'balance brought forward', 'balance carried forward', 'opening balance',
    'closing balance', 'statement period', 'sort code', 'account number',
    'page ', 'continued', 'total', 'summary',
]
# Words that mark a table column as the description
DESCRIPTION_KEYWORDS = ['description', 'detail', 'narrative', 'payee', 'transaction']
NO_DESCRIPTION = '(no description)'
MIN_TABLE_TRANSACTIONS = 2  # with fewer than this from the tables, the text is read line by line instead
MAX_SKIPPED_SHOWN = 15  # lines listed by --debug


def parse_date(text):
    """Try to find and parse a date at the start of a line."""
    for pattern, fmt in DATE_PATTERNS:
        m = re.match(pattern, text.strip())
        if not m:
            continue

        year, month, day = m.groups() if fmt == 'ymd' else reversed(m.groups())
        year = int(year)
        month = MONTHS[month.lower()] if fmt == 'dmonthy' else int(month)
        if year < 100 and fmt != 'ymd':
            year += 2000

        try:
            return datetime(year, month, int(day)).strftime('%Y-%m-%d'), m.end()
        except ValueError:  # not a real date, e.g. 31/02/2025
            continue

    return None, 0


def parse_amount(text):
    """Turn text such as £1,234.50 into a number, or None if it isn't one."""
    try:
        return float(text.replace('£', '').replace(',', '').strip())
    except ValueError:
        return None


def extract_amounts(text):
    """Find all money-like values in a line of text."""
    amounts = [parse_amount(match.replace(' ', '')) for match in AMOUNT_PATTERN.findall(text)]

    return [amount for amount in amounts if amount is not None]


def looks_like_skip_line(text):
    lower_text = text.lower()
    return any(k in lower_text for k in SKIP_KEYWORDS)


def choose_transaction_amount(amounts):
    """
    Pick the transaction amount from the amounts on a line. With three or more, the last is taken as the balance and
    the one before it as the transaction, which is negative if the first (a "Debit"-looking column) is non-zero.
    With one or two, it is the first.
    """
    if len(amounts) < 3:
        return amounts[0]

    return -abs(amounts[-2]) if amounts[0] != 0 else abs(amounts[-2])


def extract_transactions_from_text(full_text, debug=False):
    """
    Fallback line-by-line heuristic extraction for PDFs where table
    extraction doesn't produce clean rows.
    """
    rows = []
    skipped = []
    for line in full_text.split('\n'):
        line = line.strip()
        if not line or looks_like_skip_line(line):
            continue

        date_str, date_end = parse_date(line)
        if not date_str:
            continue

        amounts = extract_amounts(line)
        if not amounts:
            skipped.append(line)
            continue

        # The description is everything between the date and the first amount
        rest = line[date_end:].strip()
        # Strip trailing amounts from the description
        desc = AMOUNT_PATTERN.sub('', rest).strip()
        desc = re.sub(r'\s{2,}', ' ', desc)

        rows.append({
            'date': date_str,
            'description': desc or NO_DESCRIPTION,
            'amount': choose_transaction_amount(amounts),
        })

    if debug and skipped:
        print(f"\n[DEBUG] {len(skipped)} lines had a date but no amount detected:")
        for s in skipped[:MAX_SKIPPED_SHOWN]:
            print(f"    {s}")

    return rows


def find_column(header, is_match):
    """Return the position of the first column whose heading matches, or None."""
    return next((i for i, heading in enumerate(header) if is_match(heading)), None)


def find_columns(header):
    return {
        'date': find_column(header, lambda h: 'date' in h),
        'description': find_column(header, lambda h: any(k in h for k in DESCRIPTION_KEYWORDS)),
        'amount': find_column(header, lambda h: h in ('amount', 'value')),
        'credit': find_column(header, lambda h: 'credit' in h or 'paid in' in h or 'money in' in h),
        'debit': find_column(header, lambda h: 'debit' in h or 'paid out' in h or 'money out' in h),
    }


def get_cell(row, column):
    """Return a cell's text, or nothing if the table has no such column or the row is too short."""
    if column is None or column >= len(row):
        return ''

    return str(row[column] or '')


def read_row_amount(row, columns):
    """Read a row's amount from its Amount column, or else from Credit and Debit. None if there isn't one."""
    amount_text = get_cell(row, columns['amount'])
    if amount_text:
        return parse_amount(amount_text)

    if columns['credit'] is None and columns['debit'] is None:
        return None

    credit = parse_amount(get_cell(row, columns['credit'])) or 0.0
    debit = parse_amount(get_cell(row, columns['debit'])) or 0.0

    return credit - debit


def read_table_row(row, columns):
    """Turn a table row into a transaction, or None if it isn't one."""
    date_str, _ = parse_date(get_cell(row, columns['date']))
    if not date_str:
        return None

    desc = get_cell(row, columns['description']).strip()
    amount = read_row_amount(row, columns)
    if amount is None or (amount == 0 and not desc):
        return None

    return {'date': date_str, 'description': desc or NO_DESCRIPTION, 'amount': amount}


def read_table(table):
    """Return the transactions in a table, or none if it has no date column."""
    if not table or len(table) < 2:
        return []

    columns = find_columns([str(c or '').lower().strip() for c in table[0]])
    if columns['date'] is None:
        return []

    transactions = [read_table_row(row, columns) for row in table[1:] if row]

    return [t for t in transactions if t]


def extract_transactions_from_tables(pdf, debug=False):
    """
    Try pdfplumber's table extraction first — works well for banks that
    export proper tabular PDFs (most do).
    """
    rows = [t for page in pdf.pages for table in page.extract_tables() for t in read_table(table)]

    if debug:
        print(f"[DEBUG] Table extraction found {len(rows)} rows")

    return rows


def remove_duplicates(transactions):
    """Sort by date, and drop exact repeats."""
    unique = {}
    for t in sorted(transactions, key=lambda t: t['date']):
        unique.setdefault((t['date'], t['description'], t['amount']), t)

    return list(unique.values())


def write_csv(csv_path, transactions):
    with open(csv_path, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(['Date', 'Description', 'Amount'])
        for t in transactions:
            writer.writerow([t['date'], t['description'], f"{t['amount']:.2f}"])


def convert(pdf_path, csv_path, debug=False):
    print(f"Reading {pdf_path}...")
    transactions = []

    with pdfplumber.open(pdf_path) as pdf:
        print(f"  {len(pdf.pages)} page(s)")

        # Strategy 1: table extraction (works for most modern bank PDFs)
        transactions = extract_transactions_from_tables(pdf, debug=debug)

        # Strategy 2: fallback to line-by-line text heuristics
        if len(transactions) < MIN_TABLE_TRANSACTIONS:
            print("  Table extraction found little/nothing — trying text-based extraction...")
            full_text = "\n".join(page.extract_text() or "" for page in pdf.pages)
            transactions = extract_transactions_from_text(full_text, debug=debug)

    if not transactions:
        print("\n❌ Could not extract any transactions from this PDF.")
        print("   The layout may be unusual. Try running with --debug for more detail,")
        print("   or check if your bank offers a direct CSV export instead.")
        sys.exit(1)

    deduped = remove_duplicates(transactions)
    write_csv(csv_path, deduped)

    print(f"\n✅ Wrote {len(deduped)} transactions to {csv_path}")
    print(f"   Date range: {deduped[0]['date']} to {deduped[-1]['date']}")
    print(f"   You can now import {csv_path} directly into DanOS Finance.")


def main():
    parser = argparse.ArgumentParser(description="Convert a PDF bank statement to a clean CSV for DanOS.")
    parser.add_argument('pdf_file', help="Path to the PDF statement")
    parser.add_argument('-o', '--output', help="Output CSV path (default: same name, .csv extension)")
    parser.add_argument('--debug', action='store_true', help="Show extra detail about what was/wasn't parsed")
    args = parser.parse_args()

    output = args.output or re.sub(r'\.pdf$', '.csv', args.pdf_file, flags=re.IGNORECASE)
    if output == args.pdf_file:
        output += '.csv'

    convert(args.pdf_file, output, debug=args.debug)


if __name__ == '__main__':
    main()
