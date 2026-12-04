# ELEC 3 Set 2 submission checklist

Leomhel P. Anthwal | IV-BSIT C

Submission window from the assignment: November 30 to December 6, 2026; deadline December 6 at 11:59 PM. Confirm the instructor's class announcement for any changes.

## Completed locally

- N4 HTTP server, port 8000, three pages and 404 response.
- N5 students API, five endpoints, three sample records, endpoint README.
- N6 independent copy of N5 with two next-based middleware functions.
- Required comment headers and short code comments.
- Six-sentence N6_answers.pdf. Review and express the explanation in your own words.
- Importable Postman collection with five requests and response checks.
- Automated checks: run `node --test set2/verify.test.js` from the repository root.
- Work is on branch `set-2`; local commits record the implementation and supporting files.

## Still needed before submission

- Run each program yourself and make sure you can explain it. The assignment requires individual work and your own explanation.
- Capture N4 home, about, contact and 404 browser screenshots, with the address bar and your name visible.
- Start N6 and use Postman or Thunder Client to run all five endpoints. Save each successful request/response screenshot plus the logger terminal screenshot. The imported collection is named with your full name.
- Capture an N5 API screenshot for the root README's one-image-per-activity requirement.
- Save images in each activity's screenshots folder and embed at least one per activity in the root README. Commit the new evidence.
- Confirm Set 1 has been merged into main before merging Set 2; this branch was created from your current set-1 branch.
- Push set-2, open a pull request to main listing N4, N5, N6 and any incomplete work, then merge by the deadline. These remote steps have not been performed.
- Record your own 5 to 10 minute video with your face visible at the start or throughout. State your name, section, course and set. Show each running activity, explain its important code, describe your actual approach and difficulties, and show the commits and merged pull request. Speak in your own words; do not use an AI voice or read a script.
- Upload the three activity folders, screenshots, N6 answers, and video to your own ELEC 3 class Drive folder under SET 2 during the submission window. Exclude node_modules and .git; do not commit the video to GitHub.
- Add the required links file with your name, section, repository URL and actual merged PR URL. Repository: https://github.com/leoloves2004/ELEC3-Nodejs-Anthwal. No merged Set 2 PR URL exists yet.
- Confirm the public repository is accessible in a private browser window and Drive outputs match the committed repository files.

## Video preparation prompts

Use these to prepare your own explanation, not as a narration script:

- N4: How does the URL select a response, and why does the missing page use status 404?
- N5: How do the method and URL identify each operation? How is JSON read? Why is POST status 201? Where is the array stored, and what happens on restart?
- N6: Trace logger -> next -> JSON middleware -> next -> route -> response. Explain what a middleware that never calls next would do.
- Demonstrate a valid request, missing student, invalid JSON, and the logger's date/time. Explain a difficulty you actually encountered.
