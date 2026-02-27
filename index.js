const express = require("express");
const methodOverride = require("method-override");

require("dotenv").config();
if (process.env.NODE_ENV !== "production") {
  require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
}

const bodyParser = require("body-parser");

const database = require("./config/database");
const systemConfig = require("./config/system");

const flash = require("express-flash");
const session = require("express-session");
const cookieParser = require("cookie-parser");

const app = express();
const PORT = process.env.PORT || 3000;

const clientRoute = require("./routes/client/index.route");
const adminRoute = require("./routes/admin/index.route");
const { dirname } = require("node:path");

database.connect();

app.set("views", `${__dirname}/views`);
app.set("view engine", "pug");

app.locals.prefixAdmin = systemConfig.prefixAdmin;

// Express Flash
app.use(cookieParser("Spinach626"));
app.use(session({ cookie: { maxAge: 5000 } }));
app.use(flash());

app.use(express.static(`${__dirname}/public`));

app.use(methodOverride("_method"));

app.use(bodyParser.urlencoded());

// Routes
clientRoute(app);
adminRoute(app);
// End route

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
