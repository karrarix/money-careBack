const sqlite = require("sqlite3");
const { Sequelize } = require("sequelize");

sqlite.verbose();

const dbpath = 'C:\Users\Tuf\Documents';

async function sqinit(){

await new  sqlite.Database(dbpath,  (err) => {
  if (err) {
    console.error(err.message);
  }
  console.log('Connected to the SQLite database.');
});

};

const con = new Sequelize({
  dialect: "sqlite",
  storage: dbpath,
});



async function testConnection() {
  try {
    await con.authenticate();
    console.log("Connection has been established successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

testConnection();


module.exports = {
  sqinit,
  testConnection,
  con
};