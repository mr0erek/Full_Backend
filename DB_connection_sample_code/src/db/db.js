const mongoose = require("mongoose");

/* 
what is async-await stuff : inside that specific async function, execution pauses at await until the connection either fulfills (succeeds) or rejects (fails and jumps to catch).

However, it does not freeze the rest of Node.js app. Any code outside that async function keeps running immediately without waiting.

Here is the exact order in which Node.js executes it:

async function connectDB() {
  console.log("1. Starting DB connection...");
  
  await mongoose.connect("mongodb://127.0.0.1:27017/myApp");
  
  console.log("3. DB connected!"); // Waits for the connection to fulfill
}

connectDB();
console.log("2. This runs immediately without waiting!");
credit : gemini
*/
async function ConnectDB() {
  await mongoose.connect(
    // "mongodb+srv://temp:temp@completebackend.q2umfmc.mongodb.net/BasicDB",
    "mongodb://temp:temp@ac-pvuuk20-shard-00-00.q2umfmc.mongodb.net:27017,ac-pvuuk20-shard-00-01.q2umfmc.mongodb.net:27017,ac-pvuuk20-shard-00-02.q2umfmc.mongodb.net:27017/?ssl=true&replicaSet=atlas-jjr10q-shard-0&authSource=admin",
  );
  console.log("Connected to DB");
}

module.exports = ConnectDB; // this will be aquired by server.js
/* 
AS the DB is created, now to store data, we first need tool tell DB that how exectly our will store (schema)
we need to create a schema which will be done in models dir.
eg:  note = { title:<>, description:<> }
so we will create into a file called note.model.js into models dir. at root dir.
*/
