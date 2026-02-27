module.exports.createProduct = (req, res) => {
  if (!req.body.title) {
    const redirectPath = req.get("Referrer");
    res.redirect(redirectPath);
    return;
  }
  next();
};
