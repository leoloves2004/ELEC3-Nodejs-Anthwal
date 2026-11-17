# N5 - REST-style API

Leomhel P. Anthwal | IV-BSIT C | ELEC 3 - Node.js

## Run

From the repository root:

```powershell
node set2/n5-api/index.js
```

Or open this activity folder and run `npm start`. No packages need installing.
Base URL: `http://localhost:8001`. Stop with Ctrl+C.

## Endpoints

| Method | Endpoint | Purpose | Success |
| --- | --- | --- | --- |
| GET | /api/students | Return all students | 200 |
| GET | /api/students/:id | Return one student | 200 |
| POST | /api/students | Create a student with a server-generated ID | 201 |
| PUT | /api/students/:id | Replace the editable fields of a student | 200 |
| DELETE | /api/students/:id | Delete a student and return a confirmation | 200 |

POST and PUT require `Content-Type: application/json` and all three fields:

```json
{"name":"Ana Reyes","section":"IV-BSIT C","average":88}
```

Names and sections must be non-empty strings. Average must be a JSON number from 0 to 100. IDs are managed by the server. Sample student names other than the author are demonstration data.

Every response is JSON. Missing students/routes return 404; invalid JSON or fields return 400; unsupported methods return 405 with an Allow header; a non-JSON body returns 415; bodies over 64 KiB return 413. Data stays in an array and resets to three sample records after restarting. Deleted IDs are not reused during the same run.

