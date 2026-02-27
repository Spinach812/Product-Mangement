const mongoose = require("mongoose");
const slug = require("mongoose-slug-updater");
mongoose.plugin(slug);

const productSchema = new mongoose.Schema(
  {
    title: String,
    price: Number,
    quantity: Number,
    discountPercentage: Number,
    thumbnail: String,
    status: String,
    deleted: {
      type: Boolean,
      default: false,
    },
    slug: { type: String, slug: "title" },
  },
  {
    timestamps: true,
  },
);

const Product = mongoose.model("Product", productSchema, "products");

module.exports = Product;
