/*
Name: Leomhel P. Anthwal
Section: IV-BSIT C
Activity: N6 - Middleware and API Testing
Date: November 18, 2026
*/

function inputError(message, statusCode = 400) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

async function readJsonBody(request) {
    const contentType = (request.headers["content-type"] || "").split(";")[0].trim().toLowerCase();
    if (contentType !== "application/json") {
        request.resume();
        throw inputError("Use Content-Type: application/json", 415);
    }

    // Reject overly large bodies while continuing to drain the request stream.
    const chunks = [];
    let length = 0;
    for await (const chunk of request) {
        length += chunk.length;
        if (length <= 65536) chunks.push(chunk);
    }
    if (length > 65536) throw inputError("JSON body is too large", 413);
    try {
        return JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
        throw inputError("Request body must contain valid JSON");
    }
}

function validateStudent(data) {
    if (!data || typeof data !== "object" || Array.isArray(data)) {
        throw inputError("Provide a student object with name, section, and average");
    }
    if (typeof data.name !== "string" || !data.name.trim()) {
        throw inputError("Name must be a non-empty string");
    }
    if (typeof data.section !== "string" || !data.section.trim()) {
        throw inputError("Section must be a non-empty string");
    }
    if (typeof data.average !== "number" || !Number.isFinite(data.average) || data.average < 0 || data.average > 100) {
        throw inputError("Average must be a number from 0 to 100");
    }
    // Only accept editable fields; the server controls each student's ID.
    return { name: data.name.trim(), section: data.section.trim(), average: data.average };
}

module.exports = { readJsonBody, validateStudent };
