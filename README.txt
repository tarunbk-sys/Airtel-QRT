APB SLA & Tag Checker - command-line version (one CSV per run)

Same rules as the browser tool: core.js is its logic copied unchanged, including the APB holiday master.

Setup once (needs Node.js 18 or newer):
    npm install

Run:
    node run_check.js "C:\APB\extracts" --latest --issues-only
        newest extract in the folder -> output\APB_SLA_Tag_Check_Issues_YYYYMMDD.csv
    node run_check.js extract.xlsx
        every ticket, with Correct/Incorrect on each row

Options:
    --issues-only        only tickets with an issue (leave it out for every ticket)
    --latest             with a folder, use only the newest file
    --out <dir>          output folder (default: output)
    --holidays <file>    holiday master .xlsx (Enabled = Yes rows) or a .txt list
    --asof "YYYY-MM-DD HH:MM:SS"     check time (default: latest timestamp in the file)
    --from YYYY-MM-DD --to YYYY-MM-DD   created-date filter (default: whole extract)
    --full               also write every file the HTML offers for download, identical to the HTML:
                         reports/  Report with Reasons .xlsx (100,000-row parts) and Issues only .xlsx
                         updates/  due date, tag corrections, tag removal, tag fix, duplicate tags .xlsx
                         sql/      due date update and tag removal .sql, plus notes
                         python/   correction script with the rows built in, and the per-action scripts
    --cm-id <digits>     cm_id for the SQL and Python files (default 1000295, as in the HTML)
    --include-gap        same as the HTML's "include due dates after the holiday list" box

The built-in holiday list ends 26-Jan-2027. Load the 2027 master with --holidays before then.
The script warns when due dates fall after the list.
