const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: '***REMOVED***',
    password: '***REMOVED***',
    database: 'student_management'
});

db.connect((err) => {
    if (err) {
        console.log('Database connection failed:', err);
    } else {
        console.log('MySQL Database Connected Successfully!');
    }
});

module.exports = db;