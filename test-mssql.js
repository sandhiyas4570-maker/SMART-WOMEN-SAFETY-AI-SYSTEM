const sql = require('mssql/msnodesqlv8');

const config = {
  connectionString: 'Driver={ODBC Driver 17 for SQL Server};Server=Z14-55M;Database=master;Trusted_Connection=yes;'
};

async function test() {
  try {
    await sql.connect(config);
    console.log("MSSQL connected successfully!");
  } catch (err) {
    console.error("MSSQL error:", err.message);
  }
}
test();
