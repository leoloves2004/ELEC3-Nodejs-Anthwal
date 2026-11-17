/*
Name: Leomhel P. Anthwal
Section: IV-BSIT C
Activity: N4 - Basic HTTP Server
Date: November 18, 2026
*/

const http = require("node:http");

// Match the pathname so query strings do not change the selected page.
const server = http.createServer((request, response) => {
    const pathname = new URL(request.url, "http://localhost:8000").pathname;
    let title;
    let content;
    let statusCode = 200;

    switch (pathname) {
        case "/":
            title = "Home";
            content = "Welcome! I am Leomhel P. Anthwal from IV-BSIT C.";
            break;
        case "/about":
            title = "About";
            content = "I am Leomhel P. Anthwal, an IT student in IV-BSIT C learning to build servers and APIs with Node.js for ELEC 3.";
            break;
        case "/contact":
            title = "Contact";
            content = "For class concerns, contact Leomhel P. Anthwal through the IV-BSIT C class communication channel.";
            break;
        default:
            title = "Page not found";
            content = "Page not found";
            statusCode = 404;
    }

    response.writeHead(statusCode, { "Content-Type": "text/html; charset=utf-8" });
    response.end(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>${title} - Leomhel P. Anthwal</title></head>
<body>
    <header><p>Leomhel P. Anthwal | IV-BSIT C | ELEC 3 | N4</p></header>
    <nav><a href="/">Home</a> | <a href="/about">About</a> | <a href="/contact">Contact</a></nav>
    <main><h1>${title}</h1><p>${content}</p></main>
</body>
</html>`);
});

if (require.main === module) {
    server.listen(8000, () => {
        console.log("Leomhel P. Anthwal | IV-BSIT C | N4");
        console.log("Server running at http://localhost:8000");
    });
    server.on("error", (error) => {
        console.error("Server error: " + error.message);
        process.exitCode = 1;
    });
}

module.exports = server;
