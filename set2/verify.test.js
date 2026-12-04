/*
Name: Leomhel P. Anthwal
Section: IV-BSIT C
Activity: N4, N5, N6 - Set 2 Verification
Date: November 18, 2026
*/

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");

async function withServer(folder, check) {
    const server = require(`./${folder}/index`);
    server.listen(0, "127.0.0.1");
    await once(server, "listening");
    try {
        await check(`http://127.0.0.1:${server.address().port}`);
    } finally {
        await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    }
}

test("N4: required pages, identity, content type, and 404", async () => {
    await withServer("n4-server", async (base) => {
        for (const path of ["/", "/about", "/contact", "/?source=test", "/missing"]) {
            const response = await fetch(base + path);
            assert.equal(response.status, path === "/missing" ? 404 : 200);
            assert.match(response.headers.get("content-type"), /^text\/html/);
            const html = await response.text();
            assert.match(html, /Leomhel P\. Anthwal/);
            assert.match(html, /IV-BSIT C/);
            if (path === "/missing") assert.match(html, /Page not found/);
        }
    });
});

for (const folder of ["n5-api", "n6-middleware"]) {
    test(`${folder}: CRUD, errors, validation, IDs, and JSON headers`, async () => {
        await withServer(folder, async (base) => {
            async function request(path, method = "GET", body, expected = 200, contentType = "application/json") {
                const response = await fetch(base + path, {
                    method,
                    headers: { "Content-Type": contentType },
                    body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body)
                });
                assert.equal(response.status, expected, `${method} ${path}`);
                assert.match(response.headers.get("content-type"), /^application\/json/);
                return response.json();
            }

            const students = await request("/api/students");
            assert.equal(students.length, 3);
            assert.equal((await request("/api/students/1")).name, "Leomhel P. Anthwal");
            await request("/api/students/999", "GET", undefined, 404);
            await request("/missing", "GET", undefined, 404);
            await request("/api/students", "PATCH", undefined, 405);
            await request("/api/students", "POST", "{invalid", 400);
            await request("/api/students", "POST", {}, 400);
            await request("/api/students", "POST", [], 400);
            await request("/api/students", "POST", null, 400);
            const sample = { name: "Test Student", section: "IV-BSIT C", average: 88 };
            for (const average of [-1, 101, "90", null]) {
                await request("/api/students", "POST", { ...sample, average }, 400);
            }
            await request("/api/students", "POST", sample, 415, "text/plain");
            await request("/api/students", "POST", { ...sample, name: "x".repeat(66000) }, 413);
            const created = await request("/api/students", "POST", { ...sample, id: 1 }, 201);
            assert.equal(created.id, 4, "Invalid requests must not consume IDs; client IDs are ignored");
            assert.equal((await request("/api/students/4")).name, sample.name);
            await request("/api/students/4", "PUT", { ...sample, average: 200 }, 400);
            assert.equal((await request("/api/students/4")).average, 88);
            const updated = await request("/api/students/4", "PUT", { ...sample, average: 95, id: 999 });
            assert.equal(updated.average, 95);
            assert.equal(updated.id, 4);
            await request("/api/students/999", "PUT", sample, 404);
            await request("/api/students/999", "DELETE", undefined, 404);
            assert.equal((await request("/api/students/4", "DELETE")).student.id, 4);
            await request("/api/students/4", "GET", undefined, 404);
            const another = await request("/api/students", "POST", sample, 201);
            assert.equal(another.id, 5, "Deleted IDs must not be reused");
            await request("/api/students/5", "DELETE");
            assert.equal((await request("/api/students/?page=1")).length, 3);
        });
    });
}

test("N6: middleware logs request information and each calls next once", () => {
    const { logger, jsonContentType } = require("./n6-middleware/middleware");
    const originalLog = console.log;
    const messages = [];
    let nextCalls = 0;
    const headers = {};
    console.log = (message) => messages.push(message);
    try {
        logger({ method: "GET", url: "/api/students?test=1" }, {}, () => nextCalls++);
        jsonContentType({}, { setHeader: (key, value) => { headers[key] = value; } }, () => nextCalls++);
    } finally {
        console.log = originalLog;
    }
    assert.equal(nextCalls, 2);
    assert.match(messages[0], /^\[\d{4}-\d{2}-\d{2}T.+Z\] GET \/api\/students\?test=1$/);
    assert.equal(headers["Content-Type"], "application/json");
});
