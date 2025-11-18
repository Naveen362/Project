const mysql = require("mysql2");
const dotenv = require("dotenv");
dotenv.config({quiet:true});

const db = mysql.createConnection({
    host: process.env.HOST,
    user: process.env.USER,
    password: process.env.PASSWORD,
    database: process.env.DBNAME
});

db.connect((err) => {
    if (err) {
        console.log("AN ERROR IN CONNECTION DB:", err);
    } else {
        console.log("MYSQL CONNECTED");
    }
});

module.exports = db.promise(); 
