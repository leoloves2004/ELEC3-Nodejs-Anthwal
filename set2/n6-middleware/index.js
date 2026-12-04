/*
Name: Leomhel P. Anthwal
Section: IV-BSIT C
Activity: N6 - Middleware and API Testing
Date: November 18, 2026
*/

const http = require("node:http");
const { readJsonBody, validateStudent } = require("./validation");
const { logger, jsonContentType } = require("./middleware");


const students = [
    { id: 1, name: "Leomhel P. Anthwal", section: "IV-BSIT C", average: 90 },
    { id: 2, name: "Juan Cruz", section: "IV-BSIT C", average: 85 },
    { id: 3, name: "Maria Santos", section: "IV-BSIT C", average: 92 }
];
let nextId = 4;

function sendJson(response, statusCode, data) {
    response.statusCode = statusCode;
    response.end(JSON.stringify(data));
}

async function handleRoutes(request, response) {
    const pathname = new URL(request.url, "http://localhost:8002").pathname;
    const match = pathname.match(/^\/api\/students(?:\/([1-9]\d*))?\/?$/);
    if (!match) {
        return sendJson(response, 404, { message: "Endpoint not found" });
    }

    const id = match[1] === undefined ? null : Number(match[1]);
    const studentIndex = students.findIndex((student) => student.id === id);

    if (request.method === "GET") {
        if (id === null) return sendJson(response, 200, students);
        if (studentIndex === -1) return sendJson(response, 404, { message: "Student not found" });
        return sendJson(response, 200, students[studentIndex]);
    }

    if (request.method === "POST" && id === null) {
        const data = await readJsonBody(request);
        const validData = validateStudent(data);
        const student = { id: nextId++, ...validData };
        students.push(student);
        return sendJson(response, 201, student);
    }

    if (request.method === "PUT" && id !== null) {
        if (studentIndex === -1) return sendJson(response, 404, { message: "Student not found" });
        const data = await readJsonBody(request);
        students[studentIndex] = { id, ...validateStudent(data) };
        return sendJson(response, 200, students[studentIndex]);
    }

    if (request.method === "DELETE" && id !== null) {
        if (studentIndex === -1) return sendJson(response, 404, { message: "Student not found" });
        const [student] = students.splice(studentIndex, 1);
        return sendJson(response, 200, { message: "Student deleted", student });
    }

    response.setHeader("Allow", id === null ? "GET, POST" : "GET, PUT, DELETE");
    sendJson(response, 405, { message: "Method not allowed" });
}

const server = http.createServer((request, response) => {
    // Each middleware calls next(), passing control to the following step.
    logger(request, response, () => {
        jsonContentType(request, response, () => {
            handleRoutes(request, response).catch((error) => {
                sendJson(response, error.statusCode || 500, {
                    message: error.statusCode ? error.message : "Internal server error"
                });
            });
        });
    });
});

if (require.main === module) {
    server.listen(8002, () => {
        console.log("Leomhel P. Anthwal | IV-BSIT C | N6");
        console.log("Students API running at http://localhost:8002/api/students");
    });
    server.on("error", (error) => {
        console.error("Server error: " + error.message);
        process.exitCode = 1;
    });
}

module.exports = server;


/* {"name":"Ana Reyes","section":"IV-BSIT C","average":88} */