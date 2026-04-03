const productRoutes = require("./product.route");
const homeRoutes = require("./home.route");
const checkoutRoutes = require("./checkout.route");
const userRoutes = require("./user.route");
const chatRoutes = require("./chat.route");
const usersRoutes = require("./users.route");
const roomChatRoute = require("./room-chat.route");

const authMiddleware = require("../../middlewares/client/auth.middleware");
const userMiddleware = require("../../middlewares/client/user.middleware");
const settingMiddleware = require("../../middlewares/client/setting.middleware");

module.exports = (app) => {
  app.use(userMiddleware.infoUser);

  app.use(settingMiddleware.settingGeneral);

  app.use("/", homeRoutes);

  app.use("/products", productRoutes);

  app.use("/checkout", checkoutRoutes);

  app.use("/user", userRoutes);

  app.use("/chat", authMiddleware.requireAuth, chatRoutes);

  app.use("/users", authMiddleware.requireAuth, usersRoutes);

  app.use("/room-chat", authMiddleware.requireAuth, roomChatRoute);
};
