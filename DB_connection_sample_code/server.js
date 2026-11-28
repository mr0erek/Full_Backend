const app = require("./src/app");
const PORT = 9929;
const ConnectDB = require("./src/db/db");
ConnectDB();

/* 
Another approach using object 
*/

// const Server = {
//     // Properties (data)
//     PORT: 3000,
//     isRunning: false,
//     //Method (a function inside an object)
//     start: function(){
//         this.isRunning = true;
//         console.log("Server started on port " + this.PORT);
//     }

// }
// Server.start();

app.listen(PORT, () => {
  console.log("Server is started on PORT:" + PORT);
});
