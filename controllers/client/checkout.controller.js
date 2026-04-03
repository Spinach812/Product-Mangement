// [GET] /checkout
exports.index = (req, res) => {
  res.render("client/pages/checkout/index", {
    pageTitle: "Checkout",
  });
};
