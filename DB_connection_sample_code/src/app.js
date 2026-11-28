const express = require("express");
const app = express();
const noteModel = require("../models/note.model");

app.use(express.json());
/* API endpoint creation Plan
Create : POST   /note        => Create a note
READ   : GET    /note        => Read all notes
       : GET    /note/:index => Read a single note
Update : PATCH  /note/:index => Update a single note's particular content
       : PUT    /note/:index => Update a single note's whole content
Delete : Delete /note/:index => Delete a single note 
*/

app.post("/notes", async (req, res) => {
  //as the data is in json we need a middleware app.use(express.json())
  const data = req.body; // data is an object, so this may contain multiple one or more key:value paires eg: { title, description }

  //because this part takes time and js do not freezes it execution we use await
  //noteModel.create(data) // bad practice
  await noteModel.create({
    title: data.title,
    description: data.description,
  });

  res.status(201).json({ message: "note created successfully" });
});

app.get("/notes", async (req, res) => {
  const notes = await noteModel.find(); // as find returns as array of object
  /* 
  find() => [{}, {}, {}] arrag of objects or [] empty array
  findOne => {} or null
  */
  res.status(200).json({
    message: "Notes Fetched",
    notes: notes,
  });
});
app.get("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const note = await noteModel.findById(id);

  res.status(200).json({
    message: "Note Fetched",
    notes: note,
  });
});

app.patch("/notes/:index", async (req, res) => {
  const index = req.params.index;
  //   const data = req.body;
  const title = req.body.title;
  await noteModel.findOneAndUpdate(
    {
      _id: index,
    },
    {
      title: title, // hardcoded title for now only
    },
  ); // it ask for 2 arguments
  const updated_note = await noteModel.findById(index);
  res.status(200).json({
    message: "Note updated successfully!",
    updated_notes: updated_note,
  });
});
// app.put("/notes/:id", async(req, res) =>{
//     const id = req.params.id
//     await noteModel.findOneAndReplace()
// })
app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;
  await noteModel.findOneAndDelete({
    _id: id,
  });

  res.status(200).json({
    message: "The note Delete successfully!",
  });
});
module.exports = app;
