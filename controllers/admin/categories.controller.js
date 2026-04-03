// [GET] /admin/categories
module.exports.index = async (req, res) => {
  res.render("admin/pages/categories/index", {
    pageTitle: "Categories Page",
  });
};
