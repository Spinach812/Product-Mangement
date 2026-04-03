const dashboardRoutes = require("./dashboard.route");
const productRoute = require("./product.route");
const categoryRoute = require("./category.route");
const rolesRoute = require("./role.route");
const accountsRoute = require("./accounts.route");
const authRoute = require("./auth.route");
const myAccountRoute = require("./my-account.route");
const settingRoute = require("./setting.route");

const authMiddleware = require("../../middlewares/admin/auth.middleware");
const authController = require("../../controllers/admin/auth.controller");

const systemConfig = require("../../config/system");

module.exports = (app) => {
  const ADMIN_PATH = systemConfig.prefixAdmin;

  app.get("/", authController.login);

  app.use(
    ADMIN_PATH + "/dashboard",
    authMiddleware.requireAuth,
    dashboardRoutes,
  );

  app.use(ADMIN_PATH + "/products", authMiddleware.requireAuth, productRoute);

  app.use(
    ADMIN_PATH + "/categories",
    authMiddleware.requireAuth,
    categoryRoute,
  );

  app.use(ADMIN_PATH + "/roles", authMiddleware.requireAuth, rolesRoute);

  app.use(ADMIN_PATH + "/accounts", authMiddleware.requireAuth, accountsRoute);

  app.use(ADMIN_PATH + "/auth", authRoute);

  app.use(
    ADMIN_PATH + "/my-account",
    authMiddleware.requireAuth,
    myAccountRoute,
  );

  app.use(ADMIN_PATH + "/settings", authMiddleware.requireAuth, settingRoute);
};
