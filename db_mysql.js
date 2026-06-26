const mysql = require('mysql2');

// Create the connection configuration
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root1234', // ⚠️ CHANGE THIS to your MySQL Workbench/root password
  database: 'education_system'
});

// Connect to the database engine
db.connect(err => {
  if (err) {
    console.log("❌ MySQL Connection Error: " + err.message);
  } else {
    console.log("✅ MySQL Connected successfully!");
  }
});

module.exports = db;