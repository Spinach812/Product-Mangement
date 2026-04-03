module.exports.loginPost = (req, res, next) => {
  if (!req.body.email || !req.body.password) {
    req.flash("error", "Email and password are required");
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }
  next();
};
