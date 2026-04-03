const User = require("../../models/user.model");

module.exports.requireAuth = async (req, res, next) => {
  const token = req.cookies.tokenUser;

  if (!token) {
    res.redirect("/user/login");
    return;
  } else {
    const user = await User.findOne({
      tokenUser: token,
      deleted: false,
    }).select("-password");
    if (!user) {
      res.redirect("/user/login");
      return;
    }

    res.locals.user = user;

    next();
  }
};
