// Destructure the exact variables you need
const { appName, port, dbConfig, allowedRoles, greet } = require("./src/app");

console.log(appName);          // "MyShop"
console.log(port);             // 3000
console.log(dbConfig.host);    // "localhost"
console.log(allowedRoles[0]);  // "admin"
console.log(greet("Alex"));    // "Welcome to MyShop, Alex!"