const Product = require("../../models/product.model");
// [GET] /products
module.exports.index = async (req, res) => {
  try {
    const products = await Product.find({});
    const newProduct = products.map((item) => {
      item.priceNew = (
        item.price -
        (item.price * item.discountPercentage) / 100
      ).toFixed(2);
      return item;
    });

    res.render("client/pages/products/index", {
      pageTitle: "Products Page",
      products: newProduct,
    });
  } catch (error) {
    console.error("Error in product controller:", error);
    res.status(500).send("Error");
  }
};
