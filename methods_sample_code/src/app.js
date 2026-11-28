/* Server Ko Create karna  */
const express = require("express");
const app = express();
// const PORT = 3000;
/* 
note = 
{
title : "My first Note"
description : "this is my first note"

} as object single note but what for multiple notes? 

const notes = [
    
    {
        title : "My first Note",
        description : "this is my first note"
    },
    {
        title : "My Second Note",
        description : "this is my Second note"
    },
    {
        title : "My Third Note",
        description : "this is my Third note"
    }

    ]
*/
const notes = [];
/* title, description kon dega? 
kese dega ? using fronend -> backend via POST method (REST)
*/

// --- REST API ---
app.use(express.json());
// POST
/* We remember that frontend se jo bhi data aane wala hai ya aaraha hai usse hum (req, res) se access karete hai*/
app.post("/notes", (req, res) => {
  // api - /notes to check this api we need frontend data comming to backend but as don't have fronend port ready will use likewise tool that can act as it, postman or CLI tool like curl to check API
  // assuming we know that we can get data from fronend via req.body
  console.log(req.body);
  /* directly req.body is not access by this we need middleware for this,
       we'll use here app.use(express.json()) a middleware 
    */
  // Now I want to push this data into notes array
  notes.push(req.body);
  //then I'll send the response
  res.status(201).json({
    message: "note created successfully",
  });
});

app.get("/notes", (req, res) => {
  res.status(200).json({
    message: "notes fetched successfully",
    notes: notes,
  });
});

// --- DELETE ---
/* 
api -> /notes/index 
index represent n - 1 value 0..n - 1
/notes -> static part 
/notes/index -> /index -> dynamic part express called as parameter (param) 
eg: /notes/0 ; /notes/1;  /notes/2 ... /notes/n - 1
in express it is denoted as `:<variable_name>` -> /notes/:index
*/

app.delete("/notes/:index", (req, res) => {
  /* 
    To check what param we are getting we can check via `req.param.index` where index will represent as variable
    */
  const index = req.params.index;

  // console.log(`Notes no. ${Number(index) + 1} is\n\n${notes[ index ]}`)
  delete notes[index];

  res.status(200).json({
    message: "note is deleted successfully",
  });
});

// --- Patch --- Suppose I want to update description in any note
app.patch("/notes/:index", (req, res) => {
  // Generally to update, we can req.body (an object)
  const index = req.params.index; //Defined Index to be taken as parameter
  const description = req.body.description; // Defined description, which is expected from req.body
  const title = req.body.title;
  //updating description in n - 1 note
  notes[index].description = description;
  //updating title
  notes[index].title = title;
  res.status(200).json({
    message: "note updated successfully",
  });
});
module.exports = app;
