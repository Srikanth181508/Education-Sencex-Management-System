const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');

const { User, Dataset } = require('./db_mongo'); // Mongo
const db = require('./db_mysql'); // MySQL

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// FILE UPLOAD
const upload = multer({ dest: 'uploads/' });

// SIGNUP (MongoDB)
app.post('/signup', async (req, res) => {
    await User.create(req.body);
    res.json({ message: "Signup success" });
});

// LOGIN
app.post('/api/login', async (req, res) => {
    const user = await User.findOne(req.body);
    if (user) res.json({ message: "Login success" });
    else res.status(401).json({ message: "Invalid" });
});

// DATA INPUT (MySQL)
app.post('/data', (req, res) => {
    const sql = "INSERT INTO datasets (data) VALUES (?)";
    db.query(sql, [JSON.stringify(req.body)], () => {
        res.json({ message: "Data stored" });
    });
});

// ANALYTICS
app.get('/analytics', async (req, res) => {
    const mongoData = await Dataset.find();
    res.json({ total: mongoData.length, data: mongoData });
});

// FILE UPLOAD
app.post('/upload', upload.single('file'), (req, res) => {
    res.json({ message: "File uploaded" });
});

// START SERVER
app.listen(5000, () => console.log("Server running http://localhost:5000"));
const port = 5000;
app.listen(port, () => {
    console.log(`Server is running successfully on port ${port}`);
});