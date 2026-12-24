APB SLA & Tag Checker - automated workflow
==========================================

What it replaces
----------------
  Before:  S3 report  ->  emailed to a person  ->  person opens the HTML tool, uploads the CSV, clicks Run
           ->  person downloads the report and update files
  Now:     Jenkins does the same thing on a schedule, with the same rules and the same output files.


Workflow
--------

   +---------------------------+
   |  Kapture report engine    |
   |  writes Airtel QRT report |
   +-------------+-------------+
                 |  new CSV in a dated folder
                 v
   +---------------------------+
   |  AWS S3                   |
   |  custom_report/1000295/   |
   |    yyyy-mm-dd/            |
   +-------------+-------------+
                 ^
                 |  read only
                 |
 ================|=======================================================
  JENKINS        |      runs at 8 AM, 12 PM, 3 PM, 6 PM, 8 PM (IST)
                 |
   +-------------+-------------+
   | 1. Start                  |   a temporary Kubernetes pod is created
   +-------------+-------------+
                 v
   +---------------------------+
   | 2. Get the tool           |   latest code from the GitHub repo
   +-------------+-------------+
                 v
   +---------------------------+
   | 3. Fetch the report       |   newest date folder that has an
   |                           |   Airtel_QRT_Report file -> newest file
   +-------------+-------------+
                 v
   +---------------------------+
   | 4. Run the check          |   same rules as the HTML tool:
   |                           |   - due date (Folder SLA + holiday list)
   |                           |   - Complaint tag
   |                           |   - RBI Reportable tag
   |                           |   - duplicate / misplaced tags
   +-------------+-------------+
                 v
   +---------------------------+
   | 5. Create the files       |   the same files as the HTML buttons
   +-------------+-------------+
                 v
   +---------------------------+
   | 6. Save in Jenkins        |   every file kept with the build
   +-------------+-------------+   (last 60 runs)
                 |
 ================|=======================================================
                 |
       +---------+----------+
       v                    v
 +-------------+     +--------------------+
 | Google Chat |     | Email (optional)   |
 | summary,    |     | zip: CSV report,   |
 | reasons,    |     | update files, SQL, |
 | links       |     | Python scripts     |
 +-------------+     +--------------------+

  If any step fails: Chat (and email) get a failure message with the link to the log.
  The pod is deleted after every run. No ticket data is changed - the tool only reports.


Files each run creates (same as the HTML tool)
----------------------------------------------
  Issues report (CSV)        every ticket with a problem, with the reason
  Report with Reasons        Excel: Summary, Issue Breakdown, Report sheets (split every 100,000 rows)
  Issues only                Excel: Summary, Issue Breakdown, Report sheets
  Update files               Excel: due date, tag corrections, tag removal, tag fix, duplicate tags
  SQL files                  due date update and tag removal, plus notes
  Python scripts             correction script with the rows built in, and one script per action


Where the results go
--------------------
  Google Chat     totals, reasons with ticket counts, links to the report and all files
  Email           one zip (about 8 MB) - only if recipients are set
  Jenkins         all files, including the large Excel reports (about 150 MB for a full extract)


What it needs (set up once)
---------------------------
  GitHub access   to read the tool repo
  AWS access      read only, on custom_report/1000295/ - an IAM role on the pod's
                  service account, so no AWS keys are stored anywhere
  Chat webhook    a Kubernetes Secret in the Jenkins agent namespace, read by the pod
                  (not stored in Jenkins or in this repo)
  Email           email plugin and mail server in Jenkins (only for email)
  Memory          a pod with 8-12 GB

Docker image (optional)
-----------------------
  The Dockerfile packs the tool with everything it needs (Node 20, the xlsx library,
  AWS CLI, Python 3, IST time). Running the image runs the check on the newest file
  in input/ and writes every HTML download file to output/.
  After a code change the image has to be built and pushed again.


Things to keep in mind
----------------------
  - If no new report has arrived since the last run, the same report is checked again.
  - The check time is the latest time inside the report, not the time Jenkins runs.
  - The built-in holiday list ends on 26-Jan-2027 (no weekends after 27-Dec-2026).
    Load the 2027 holiday master before then, or due dates will be wrong.
  - The HTML tool still works for one-off manual checks; both give the same results.
