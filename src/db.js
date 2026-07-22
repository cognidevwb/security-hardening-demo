const mysql = require("mysql");
// hardcoded credentials
const conn = mysql.createConnection({ host: "db.internal", user: "root", password: "Sup3rSecret!2019" });

function getUser(id) {
  // SQL built by string concatenation — injectable
  const q = "SELECT * FROM users WHERE id = " + id;
  return conn.query(q);
}
module.exports = { getUser };
