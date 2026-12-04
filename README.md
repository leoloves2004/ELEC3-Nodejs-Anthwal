
# ELEC 3 – Node.js Activities

**Name:** Leomhel P. Anthwal  
**Section:** IV-BSIT C  
**Course:** ELEC 3 – Node.js

## Set 1 Activities

### N1 – Project Setup and Package Management

This activity demonstrates how to initialize a Node.js project, install npm packages, configure package.json, and run a JavaScript program using npm start.

**Activity Folder:** [N1 – Project Setup](set1/n1-setup)

**How to Run:**

Open the terminal in the main repository folder and run:

```powershell
cd set1/n1-setup
npm install
npm start
```

### N1 Screenshot

![N1 Program Output](set1/n1-setup/screenshots/npm%20start.jpg)

## N2 – Modular Calculator

A command-line calculator built with Node.js using
CommonJS modules. It supports addition, subtraction,
multiplication, division, and average.

### Run the program

```powershell
cd set1/n2-calculator
node index.js add 12 8
node index.js subtract 12 8
node index.js divide 12 8
node index.js multiply 12 8
```

### Activity Folder

[N2 – Modular Calculator](set1/n2-calculator)

### Screenshot

![N2 Calculator Output](set1/n2-calculator/screenshots/add.jpg)




## N3 – File Manager with fs and path

**Activity:** N3 – File Manager  
**Student:** Leomhel P. Anthwal  
**Section:** IV-BSIT C

### Description

This Node.js program uses the built-in `fs` and `path` modules to manage text files. It supports creating, reading, updating, deleting, and listing files. It also handles missing-file errors without crashing.

### How to Run

Open a terminal in the `set1/n3-file-manager` folder.

```powershell
node index.js create sample.txt "Hello World"
node index.js read sample.txt
node index.js append sample.txt " Additional text"
node index.js list
node index.js delete sample.txt
```

### Project Folder

[N3 – File Manager](set1/n3-file-manager/)

### Screenshot – List Files

![N3 File Manager List Output](set1/n3-file-manager/screenshots/list.jpg)



## Set 2 Activities

| Activity | Description | Run from the repository root |
| --- | --- | --- |
| [N4 - Basic HTTP Server](set2/n4-server/) | Home, about, contact, and 404 pages using http | `node set2/n4-server/index.js` |
| [N5 - REST-style API](set2/n5-api/) | Five students CRUD endpoints with JSON validation | `node set2/n5-api/index.js` |
| [N6 - Middleware and API Testing](set2/n6-middleware/) | Students API extended with logger and JSON middleware | `node set2/n6-middleware/index.js` |

N4: http://localhost:8000/; N5: http://localhost:8001/api/students; N6: http://localhost:8002/api/students. Run each command in its own terminal and stop it with Ctrl+C. Set 2 uses only built-in Node.js modules, so no npm install is needed. Each activity also supports `npm start` from its own folder.

### Check the programs

From the repository root, run:

```powershell
node --test set2/verify.test.js
```

The checks cover pages and 404 responses, CRUD, JSON headers, input errors, server-generated IDs, and middleware logging. They use temporary ports and do not change the data of separately running servers. Requires Node.js 18 or newer.

### Set 2 screenshot evidence

Screenshots are still pending. Capture the actual runs listed in each activity's `screenshots/README.md`, then embed one image per Set 2 activity here. N4 needs four browser screenshots with the address bar visible. N6 needs all five successful endpoint screenshots from Postman or Thunder Client and the terminal logger output.

Import [the N6 Postman collection](set2/n6-middleware/N6_Postman_collection.json) and run its numbered requests in order with N6 running. See the [N6 answers PDF](set2/n6-middleware/N6_answers.pdf) and [Set 2 submission checklist](set2/SUBMISSION_CHECKLIST.md).
