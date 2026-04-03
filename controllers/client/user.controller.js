const User = require("../../models/user.model");
const ForgotPassword = require("../../models/forgot-password.model");

const generateHelper = require("../../helpers/generate");

const md5 = require("md5");

// [GET] /user/register
module.exports.register = (req, res) => {
  res.render("client/pages/user/register", {
    pageTitle: "Sign Up",
  });
};

// [POST] /user/register
module.exports.registerPost = async (req, res) => {
  try {
    const emailExist = await User.findOne({
      email: req.body.email,
      deleted: false,
    });

    if (emailExist) {
      req.flash("error", "Email already exists");
      const redirectPath = req.get("Referrer");
      res.redirect(redirectPath);
      return;
    }
    req.body.password = md5(req.body.password);

    const user = new User(req.body);
    await user.save();

    res.cookie("tokenUser", user.tokenUser);
    res.redirect("/user/login");
  } catch (error) {
    res.send("System error: " + error.message);
  }
};

// [GET] /user/login
module.exports.login = (req, res) => {
  res.render("client/pages/user/login", {
    pageTitle: "Log In",
  });
};

// [POST] /user/login
module.exports.loginPost = async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  const user = await User.findOne({
    email: email,
    deleted: false,
  });

  if (!user) {
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }

  if (md5(password) != user.password) {
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }

  if (user.status == "inactive") {
    res.redirect("/user/login");
    return;
  }

  res.cookie("tokenUser", user.tokenUser);

  await User.updateOne({ _id: user.id }, { statusOnline: "online" });

  _io.one("connection", (socket) => {
    socket.broadcast.emit("SERVER_RETURN_USER_ONLINE", user.id);
  });

  res.redirect("/");
};

// [GET] /user/logout
module.exports.logout = async (req, res) => {
  await User.updateOne(
    { _id: res.locals.user.id },
    { statusOnline: "offline" },
  );

  _io.one("connection", (socket) => {
    socket.broadcast.emit("SERVER_RETURN_USER_OFFLINE", res.locals.user.id);
  });

  res.clearCookie("tokenUser");
  res.redirect("/");
};

// [GET] /user/password/forgot
module.exports.forgotPassword = (req, res) => {
  res.render("client/pages/user/forgot-password", {
    pageTitle: "Take the password",
  });
};

// [POST] /user/password/forgot
module.exports.forgotPasswordPost = async (req, res) => {
  const email = req.body.email;

  const user = await User.findOne({
    email: email,
    deleted: false,
  });

  if (!user) {
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }
  const otp = generateHelper.generateRandomNumber(8);
  const objForgotPassword = {
    email: email,
    opt: otp,
    expireAt: Date.now(),
  };

  const forgotPassword = new ForgotPassword(objForgotPassword);
  await forgotPassword.save();

  res.redirect(`/user/password/otp?email=${email}`);
};

// [GET] /user/password/otp
module.exports.otpPassword = async (req, res) => {
  const email = req.query.email;

  res.render("client/pages/user/otp-password", {
    pageTitle: "Enter your otp code",
    email: email,
  });
};

// [POST] /user/password/otp
module.exports.otpPasswordPost = async (req, res) => {
  const email = req.body.email;
  const otp = req.body.otp;

  const result = await ForgotPassword.findOne({
    email: email,
    otp: otp,
  });

  if (!result) {
    req.flash("error", "OTP is invalid");
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
  }
  const user = await User.findOne({
    email: email,
  });

  res.cookie("tokenUser", user.tokenUser);

  res.redirect("/user/password/reset");
};

// [GET] /user/password/reset
module.exports.resetPassword = (req, res) => {
  res.render("client/pages/user/reset-password", {
    pageTitle: "Change Password",
  });
};

// [POST] /user/password/reset
module.exports.resetPasswordPost = async (req, res) => {
  const password = req.body.password;
  const tokenUser = req.cookies.tokenUser;

  await User.updateOne(
    {
      tokenUser: tokenUser,
    },
    { password: md5(password) },
  );

  res.redirect("/");
};

// [GET] /user/info
module.exports.info = (req, res) => {
  res.render("/client/pages/user/info", {
    pageTitle: "User infomation",
  });
};
