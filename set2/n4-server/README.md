# N4 - Basic HTTP Server

Leomhel P. Anthwal | IV-BSIT C | ELEC 3 - Node.js

From the repository root, run `node set2/n4-server/index.js`.
Alternatively open this folder and run `npm start`. No packages need installing.

Visit these URLs in your browser:

- http://localhost:8000/ - home page with name and section (200)
- http://localhost:8000/about - short student description (200)
- http://localhost:8000/contact - class contact information (200)
- http://localhost:8000/missing - Page not found (404)

All responses use `text/html; charset=utf-8`. The server uses the built-in http module and listens on port 8000. Stop with Ctrl+C. Capture each page with the browser address bar visible; see `screenshots/README.md`.
