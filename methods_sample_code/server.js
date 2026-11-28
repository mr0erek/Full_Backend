/* DNS server is refusing SRV record lookup that MongoDB Atlas's mongodb+srv:// connection string requires.
const dns = require("dns");
dns.setServers(["1.1.1.1", "8.8.8.8"]);
*/

/* server ko start kerna
to automate restarting server.js use npx nodemon server.js
*/
const app = require("./src/app");
const PORT = 3000;
app.listen(PORT, () => {
  // callback function
  console.log(`Server is running at Port : ${PORT}`);
});
