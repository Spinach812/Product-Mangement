const express = require("express");
const methodOverride = require("method-override");
const path = require("path");
const moment = require("moment");
const flash = require("express-flash");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const { Server } = require("socket.io");
const http = require("http");

require("dotenv").config();
if (process.env.NODE_ENV !== "production") {
  require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
}

const bodyParser = require("body-parser");

const database = require("./config/database");
const systemConfig = require("./config/system");

const app = express();
const PORT = process.env.PORT || 3000;

const clientRoute = require("./routes/client/index.route");
const adminRoute = require("./routes/admin/index.route");
const { dirname } = require("node:path");

database.connect();

app.set("views", `${__dirname}/views`);
app.set("view engine", "pug");

// SocketIO
const server = http.createServer(app);
const io = new Server(server);
global._io = io;
// End SocketIO

app.locals.prefixAdmin = systemConfig.prefixAdmin;
app.locals.moment = moment;

// Express Flash
app.use(cookieParser("Spinach626"));
app.use(session({ cookie: { maxAge: 5000 } }));
app.use(flash());
// End Express Flash
app.use(express.static(`${__dirname}/public`));

app.use(methodOverride("_method"));

app.use(bodyParser.urlencoded({ extended: false }));

// Routes
clientRoute(app);
adminRoute(app);
app.use((req, res) => {
  res.status(404).render("client/pages/errors/404", {
    pageTitle: "404 Not Found",
  });
});
// End route

// Tiny MCE
app.use(
  "/tinymce",
  express.static(path.join(__dirname, "node_modules", "tinymce")),
);
// End Tiny MCE

server.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
