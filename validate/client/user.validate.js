module.exports.registerPost = (req, res, next) => {
  if (!req.body.fullName) {
    req.flash("error", "Title is required");
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }

  if (!req.body.email) {
    req.flash("error", "Email is required");
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }

  if (!req.body.password) {
    req.flash("error", "Password is required");
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }

  next();
};

module.exports.loginPost = (req, res, next) => {
  if (!req.body.email) {
    req.flash("error", "Email is required");
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }

  if (!req.body.password) {
    req.flash("error", "Password is required");
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }

  next();
};

module.exports.forgotPasswordPost = (req, res, next) => {
  if (!req.body.email) {
    req.flash("error", "Email is required");
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }

  next();
};

module.exports.resetPasswordPost = (req, res, next) => {
  if (!req.body.password) {
    req.flash("error", "Password is required");
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }
  if (!req.body.confirmPassword) {
    req.flash("error", "Please confirm the password");
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }
  if (req.body.password != req.body.confirmPassword) {
    req.flash("error", "Passwords do not match");
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }

  next();
};
