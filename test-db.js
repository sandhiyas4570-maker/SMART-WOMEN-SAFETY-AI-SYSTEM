const sql = require('msnodesqlv8');

const connStr = "Driver={ODBC Driver 17 for SQL Server};Server=Z14-55M;Database=master;Trusted_Connection=yes;";

sql.query(connStr, "SELECT name FROM sys.databases", (err, rows) => {
  if (err) {
    console.error("Connection failed:", err.message);
  } else {
    console.log("Databases found:", rows.map(r => r.name).join(', '));
  }
});
