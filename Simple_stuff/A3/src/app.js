// Primitives
const appName = "MyShop";
const port = 3000;
const isProduction = false;

// Reference types (Object, Array, Function)
const dbConfig = {
  host: "localhost",
  name: "shop_db"
};

const allowedRoles = ["admin", "user", "guest"];

function greet(user) {
  return `Welcome to ${appName}, ${user}!`;
}

// Export everything together as one object
module.exports = {
  appName,
  port,
  isProduction,
  dbConfig,
  allowedRoles,
  greet
};