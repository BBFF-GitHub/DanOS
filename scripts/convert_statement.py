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

import sys
import re
import csv
import argparse
from datetime import datetime

try:
    import pdfplumber
except ImportError:
    print("ERROR: pdfplumber not installed.")
    print("Run:  pip install pdfplumber")
    sys.exit(1)

# ── Date patterns banks commonly use ──────────────────────────────
DATE_PATTERNS = [
    (r'(\d{1,2})[/\-](\d{1,2})[/\-](\d{2,4})', 'dmy'),                     # 01/03/2025 or 01-03-25
    (r'(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{2,4})', 'dmonthy'),  # 01 Mar 2025
    (r'(\d{4})-(\d{2})-(\d{2})', 'ymd'),                                  # 2025-03-01
]

MONTHS = {
    'jan':1,'feb':2,'mar':3,'apr':4,'may':5,'jun':6,
    'jul':7,'aug':8,'sep':9,'oct':10,'nov':11,'dec':12
}

# Amount pattern: optional minus, optional £, digits with optional comma/decimal
AMOUNT_PATTERN = re.compile(r'-?£?\s?-?\d[\d,]*\.\d{2}')

# Words that mark a line as a balance/header/footer row to skip
SKIP_KEYWORDS = [
    'balance brought forward', 'balance carried forward', 'opening balance',
    'closing balance', 'statement period', 'sort code', 'account number',
    'page ', 'continued', 'total', 'summary',
]


def parse_date(text):
    """Try to find and parse a date at the start of a line."""
    for pattern, fmt in DATE_PATTERNS:
        m = re.match(pattern, text.strip())
        if not m:
            continue
        try:
            if fmt == 'dmy':
                d, mo, y = m.groups()
                y = int(y)
                if y < 100:
                    y += 2000
                return datetime(y, int(mo), int(d)).strftime('%Y-%m-%d'), m.end()
            elif fmt == 'dmonthy':
                d, mon, y = m.groups()
                y = int(y)
                if y < 100:
                    y += 2000
                mo = MONTHS.get(mon.lower()[:3])
                if mo:
                    return datetime(y, mo, int(d)).strftime('%Y-%m-%d'), m.end()
            elif fmt == 'ymd':
                y, mo, d = m.groups()
                return datetime(int(y), int(mo), int(d)).strftime('%Y-%m-%d'), m.end()
        except ValueError:
            continue
    return None, 0


def extract_amounts(text):
    """Find all money-like values in a line of text."""
    matches = AMOUNT_PATTERN.findall(text)
    cleaned = []
    for m in matches:
        val = m.replace('£', '').replace(',', '').replace(' ', '')
        try:
            cleaned.append(float(val))
        except ValueError:
            pass
    return cleaned


def looks_like_skip_line(text):
    low = text.lower()
    return any(k in low for k in SKIP_KEYWORDS)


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

        # Heuristic: if there are 2+ amounts, assume last one is balance,
        # second-to-last is the transaction amount. If there's a debit/credit
        # split (common in HSBC PDFs: Debit, Credit, Balance columns), the
        # transaction amount is whichever of the first two is non-zero.
        if len(amounts) >= 3:
            txn_amount = amounts[-2]
            # Determine sign: if a "Debit"-looking column came first and is non-zero, negative
            txn_amount = -abs(txn_amount) if amounts[0] != 0 and len(amounts) >= 3 else abs(txn_amount)
        elif len(amounts) == 2:
            txn_amount = amounts[0]
        else:
            txn_amount = amounts[0]

        rows.append({'date': date_str, 'description': desc or '(no description)', 'amount': txn_amount})

    if debug and skipped:
        print(f"\n[DEBUG] {len(skipped)} lines had a date but no amount detected:")
        for s in skipped[:15]:
            print(f"    {s}")

    return rows


def extract_transactions_from_tables(pdf, debug=False):
    """
    Try pdfplumber's table extraction first — works well for banks that
    export proper tabular PDFs (most do).
    """
    rows = []
    for page_num, page in enumerate(pdf.pages):
        tables = page.extract_tables()
        for table in tables:
            if not table or len(table) < 2:
                continue
            header = [str(c or '').lower().strip() for c in table[0]]

            date_col = next((i for i, h in enumerate(header) if 'date' in h), None)
            desc_col = next((i for i, h in enumerate(header) if any(k in h for k in ['description', 'detail', 'narrative', 'payee', 'transaction'])), None)
            amount_col = next((i for i, h in enumerate(header) if h in ('amount', 'value')), None)
            credit_col = next((i for i, h in enumerate(header) if 'credit' in h or 'paid in' in h or 'money in' in h), None)
            debit_col = next((i for i, h in enumerate(header) if 'debit' in h or 'paid out' in h or 'money out' in h), None)

            if date_col is None:
                continue

            for row in table[1:]:
                if not row or len(row) <= date_col:
                    continue
                raw_date = str(row[date_col] or '').strip()
                date_str, _ = parse_date(raw_date)
                if not date_str:
                    continue

                desc = str(row[desc_col]).strip() if desc_col is not None and desc_col < len(row) and row[desc_col] else ''

                amount = None
                if amount_col is not None and amount_col < len(row) and row[amount_col]:
                    try:
                        amount = float(str(row[amount_col]).replace('£', '').replace(',', '').strip())
                    except ValueError:
                        pass
                elif credit_col is not None or debit_col is not None:
                    credit = 0.0
                    debit = 0.0
                    if credit_col is not None and credit_col < len(row) and row[credit_col]:
                        try:
                            credit = float(str(row[credit_col]).replace('£', '').replace(',', '').strip())
                        except ValueError:
                            pass
                    if debit_col is not None and debit_col < len(row) and row[debit_col]:
                        try:
                            debit = float(str(row[debit_col]).replace('£', '').replace(',', '').strip())
                        except ValueError:
                            pass
                    amount = credit - debit

                if amount is None or (amount == 0 and not desc):
                    continue

                rows.append({'date': date_str, 'description': desc or '(no description)', 'amount': amount})

    if debug:
        print(f"[DEBUG] Table extraction found {len(rows)} rows")
    return rows


def convert(pdf_path, csv_path, debug=False):
    print(f"Reading {pdf_path}...")
    transactions = []

    with pdfplumber.open(pdf_path) as pdf:
        print(f"  {len(pdf.pages)} page(s)")

        # Strategy 1: table extraction (works for most modern bank PDFs)
        transactions = extract_transactions_from_tables(pdf, debug=debug)

        # Strategy 2: fallback to line-by-line text heuristics
        if len(transactions) < 2:
            print("  Table extraction found little/nothing — trying text-based extraction...")
            full_text = "\n".join(page.extract_text() or "" for page in pdf.pages)
            transactions = extract_transactions_from_text(full_text, debug=debug)

    if not transactions:
        print("\n❌ Could not extract any transactions from this PDF.")
        print("   The layout may be unusual. Try running with --debug for more detail,")
        print("   or check if your bank offers a direct CSV export instead.")
        sys.exit(1)

    # Sort by date, deduplicate exact repeats
    seen = set()
    deduped = []
    for t in sorted(transactions, key=lambda x: x['date']):
        key = (t['date'], t['description'], t['amount'])
        if key in seen:
            continue
        seen.add(key)
        deduped.append(t)

    with open(csv_path, 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(['Date', 'Description', 'Amount'])
        for t in deduped:
            writer.writerow([t['date'], t['description'], f"{t['amount']:.2f}"])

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
