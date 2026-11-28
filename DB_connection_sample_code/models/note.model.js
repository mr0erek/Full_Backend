const { default: mongoose } = require("mongoose");

// Schema
const noteSchema = new mongoose.Schema({
  title: String,
  description: String,
  age: Number,
  dob: Date,
});
/*
model - this is created to perfrom CURD operation onto DB
CURD:
Create = POST
Read = GET
Update = PATCH
Delete = DELETE
*/
const noteModel = mongoose.model("note", noteSchema);
module.exports = noteModel; // this will aquired by app.js
