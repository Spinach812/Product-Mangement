module.exports.createPost = (req, res, next) => {
  if (!req.body.fullName) {
    req.flash("error", "Full name is required");
    res.redirect("/admin/accounts/create");
    return;
  }

  if (!req.body.email) {
    req.flash("error", "Email is required");
    res.redirect("/admin/accounts/create");
    return;
  }

  if (!req.body.password) {
    req.flash("error", "Password is required");
    res.redirect("/admin/accounts/create");
    return;
  }

  next();
};
