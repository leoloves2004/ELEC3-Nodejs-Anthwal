/*
Name: Leomhel P. Anthwal
Section: IV-BSIT C
Activity: N6 - Middleware and API Testing
Date: November 18, 2026
*/

function logger(request, response, next) {
    console.log(`[${new Date().toISOString()}] ${request.method} ${request.url}`);
    next();
}

function jsonContentType(request, response, next) {
    response.setHeader("Content-Type", "application/json");
    next();
}

module.exports = { logger, jsonContentType };
