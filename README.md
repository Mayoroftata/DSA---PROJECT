🚀 Project Overview
This backend project implements four micro-services, each showcasing a fundamental data structure using a clean backend architecture:

Feature	Data Structure	Description
Task Scheduler	Queue	FIFO task processing
Undo–Redo System	Two Stacks	Text-editor style undo/redo
Unique Visitor Tracker	Set	Tracks unique users
Contacts Manager	Map	Phonebook-style key/value store

The project includes:

Modular folder structure

Controllers, Routes, and Data Models

MongoDB persistence layer (Mongoose)

Clean API responses

Easy deployment support

🏗 Folder Structure
arduino
Copy code
DSA-PROJECT/
│
├── index.js
├── package.json
├── .env
│
├── config/
│   └── db.js
│
├── datastructures/
│   ├── queue.js
│   ├── stackUndoRedo.js
│   ├── visitorSet.js
│   └── contactsMap.js
│
├── models/
│   ├── Task.js
│   ├── Action.js
│   ├── Visitor.js
│   └── Contact.js
│
├── controllers/
│   ├── tasks.controller.js
│   ├── undoRedo.controller.js
│   ├── visitors.controller.js
│   └── contacts.controller.js
│
└── routes/
    ├── tasks.routes.js
    ├── undoRedo.routes.js
    ├── visitors.routes.js
    └── contacts.routes.js

🛢 MongoDB Setup (Mongoose)
1. Create a free MongoDB database
Use: MongoDB Atlas → Free Cluster

2. Create .env file
ini
Copy code
MONGO_URI=your_mongodb_connection_string

3. Mongoose connection file
config/db.js handles database connection.

4. Each feature saves its data to MongoDB using Mongoose Models:
Task → queue tasks

Action → undo/redo actions

Visitor → unique visitors

Contact → contact list

📦 Installation & Setup
1. Clone repository
bash
Copy code
git clone <repo-url>
cd DSA-Backend
2. Install dependencies
bash
Copy code
npm install
3. Run the server
bash
Copy code
node index.js
Server starts on:

arduino
Copy code
http://localhost:5000
🔌 API Documentation
1️⃣ Task Scheduler (Queue-Based)
Description
Implements a FIFO queue for adding and processing tasks.
Tasks are stored in memory + MongoDB (persistent history).

Mongo Model: Task.js
javascript
Copy code
{
  task: String,
  createdAt: Date
}
Endpoints
➕ Add Task
POST /tasks/add

json
Copy code
{
  "task": "Send email to users"
}
📄 View Queue
GET /tasks/queue

🗑 Process Task
DELETE /tasks/process

2️⃣ Undo–Redo System (Stack-Based)
Description
Simulates text-editor actions using:

undoStack

redoStack

Actions are also saved to MongoDB for history.

Mongo Model: Action.js
pgsql
Copy code
{
  action: String,
  type: "perform" | "undo" | "redo",
  time: Date
}
Endpoints
➕ Perform Action
POST /undo/perform

json
Copy code
{
  "action": "Typed: Hello World"
}
↩ Undo
POST /undo/undo

↪ Redo
POST /undo/redo

3️⃣ Unique Visitor Tracker (Set-Based)
Description
Tracks unique user IDs (email, username, IP).
Uses:

Set in memory

MongoDB for persistence

Mongo Model: Visitor.js
javascript
Copy code
{
  visitorId: String,
  createdAt: Date
}
Endpoints
➕ Add Visitor
POST /visitors/add

json
Copy code
{
  "id": "user@example.com"
}
📄 List Visitors
GET /visitors/list

4️⃣ Contacts Manager (Map-Based)
Description
A simple backend phonebook using a Map + MongoDB.
Supports create, update, delete, search.

Mongo Model: Contact.js
arduino
Copy code
{
  name: String,
  phone: String
}
Endpoints
➕ Add Contact
POST /contacts/add

json
Copy code
{
  "name": "Femi",
  "phone": "08123456789"
}
🔍 Get Contact
GET /contacts/:name

✏ Update Contact
PUT /contacts/:name

json
Copy code
{
  "phone": "09011112222"
}
❌ Delete Contact
DELETE /contacts/:name

🧪 Testing
Use:

Postman

Thunder Client (VSCode)

Insomnia

All endpoints return structured JSON.

🚀 Deployment Instructions
You can deploy on:
Render (best for Node.js)

Railway

Vercel Serverless Functions (Express adapter)

DigitalOcean App Platform

Steps (Render)
Create new Web Service

Connect GitHub repo

Add Environment Variables (MONGO_URI, PORT)

Click Deploy

🎯 Learning Outcomes
By completing this project, you understand:

✔ Queue (FIFO)
✔ Stack (LIFO) + combined undo/redo logic
✔ Set (unique values)
✔ Map (key-value store)
✔ REST API architecture
✔ MongoDB persistence
✔ Backend separation (Routes, Controllers, Models)
✔ Real-world API implementation patterns
👨‍💻 Author
Makinde Mayowa

📄 License
This project is open-source and free to use for educational purposes.

