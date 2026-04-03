const Accounts = require("../../models/account.model");
const md5 = require("md5");

const systemConfig = require("../../config/system");

// [GET] /admin/auth/login
module.exports.login = (req, res) => {
  if (req.cookies.token) {
    res.redirect(systemConfig.prefixAdmin + "/dashboard");
    return;
  }
  res.render("admin/pages/auth/login", {
    pageTitle: "Login",
  });
};

// [POST] /admin/auth/login
module.exports.loginPost = async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  const user = await Accounts.findOne({
    email: email,
    deleted: false,
  });

  if (!user) {
    req.flash("error", "Email is not exist");
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }

  if (md5(password) !== user.password) {
    req.flash("error", "Password is incorrect");
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }

  if (user.status != "active") {
    req.flash("error", "Your account is not active");
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }

  res.cookie("token", user.token);
  res.redirect(systemConfig.prefixAdmin + "/dashboard");
};

// [GET] /admin/auth/logout
module.exports.logout = (req, res) => {
  res.clearCookie("token");
  res.redirect(systemConfig.prefixAdmin + "/auth/login");
};
