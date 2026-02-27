const dashboardRoutes = require("./dashboard.route");
const productRoute = require("./product.route");
const systemConfig = require("../../config/system");

module.exports = (app) => {
  const ADMIN_PATH = systemConfig.prefixAdmin;

  app.use(ADMIN_PATH + "/dashboard", dashboardRoutes);
  app.use(ADMIN_PATH + "/products", productRoute);
};
