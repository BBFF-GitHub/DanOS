# DanOS Scripts

## convert_statement.py

Converts a PDF bank statement into a clean CSV ready to import into DanOS Finance.

### Setup (one-time)

```
pip install pdfplumber
```

### Usage

```
python convert_statement.py mystatement.pdf
```

This creates `mystatement.csv` in the same folder, with exactly the columns DanOS expects:

```
Date,Description,Amount
2025-03-01,TESCO STORES 2034,-34.52
2025-03-03,SALARY PAYMENT,2150.00
```

To choose a different output name:

```
python convert_statement.py mystatement.pdf -o cleaned.csv
```

If it can't find any transactions (some banks use unusual PDF layouts), run with `--debug` to see what it's struggling to parse:

```
python convert_statement.py mystatement.pdf --debug
```

### How it works

The script tries two strategies, in order:

1. **Table extraction** — most modern bank PDFs embed an actual table structure. This is the most reliable method and is tried first.
2. **Text-pattern fallback** — if no usable tables are found, it scans the raw text line by line, looking for a date at the start of each line and a money amount (e.g. `£34.52` or `34.52`) elsewhere on the line.

Negative amounts represent money leaving the account; positive amounts represent money received. The converter handles both single-Amount-column layouts and split Debit/Credit column layouts.

### Limitations

Bank statement PDF layouts vary enormously. This script uses general heuristics rather than a fixed template per bank, so:

- It works well for most standard tabular statements
- Statements with unusual multi-line transaction descriptions may merge or split incorrectly
- Always check the row count and date range printed at the end against your actual statement before importing into DanOS
- DanOS's own import screen will also let you preview every transaction before confirming, so any conversion errors are easy to catch and remove
