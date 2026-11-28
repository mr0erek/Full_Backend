const express = require('express');
const app = express();
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running at ${PORT}...`);
});

app.get("/", (req, res) => {
res.send("Hello there");
});

app.get("/about", (req, res) => {
    res.send(`This is the About section and server is running at ${PORT}`);
});
