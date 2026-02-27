// [GET] /
module.exports.index = (req, res) => {
  console.log("Home page accessed");
  res.render("client/pages/home/index", { pageTitle: "Home Page" });
};
