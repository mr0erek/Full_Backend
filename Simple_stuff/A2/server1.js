const express = require('express');

const app = express(); //created a server on app variable
/**
 * this creates a server instances (example) into app variable. 
 * you can use any variable name to your choice.
 */
const PORT = 1024;

app.listen(PORT, ()=> { //.listen  method is used to start server 
    console.log(`server is running at port ${PORT}`); //callback function
});

app.get("/", (req, res) => { 
/*  request(req) = Data incomming from fronend can only be accessible with it
    response(res) = Data to be sended for a respective req
*/
    res.send(" || SITA RAM ||");
});

app.get("/about", (req, res) => {
    res.send(`This is <b>ABOUT</b> section<br><br>THE SERVER's INTERNAL PORT IS AT ${PORT}`);
});