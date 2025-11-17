const express = require("express");
const app = express();
const connectDB = require("./config/db");

connectDB();

app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.json({ message: "DSA Backend Project Live - Makinde Mayowa (@Mayoroftata)" });
});
app.use("/tasks", require("./routes/tasks.routes"));
app.use("/undo", require("./routes/undoRedo.routes"));
app.use("/visitors", require("./routes/visitors.routes"));
app.use("/contacts", require("./routes/contacts.routes"));

app.listen(5000, () => console.log("Server running at http://localhost:5000"));
