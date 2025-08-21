const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root', // Change this to your MySQL password
  database: 'badminton_booking'
});

module.exports = connection;
