const express = require("express");
const route = express.Router();
const multer = require("multer");
const storageMulter = require("../../helpers/uploadMulter");
const upload = multer({ storage: storageMulter() });

const controller = require("../../controllers/admin/product.controller");
const validate = require("../../validate/admin/product.validate");

route.get("/", controller.index);

route.patch("/change-status/:status/:id", controller.changeStatus);

route.patch("/change-multi", controller.changeMulti);

route.delete("/delete/:id", controller.deleteItem);

route.get("/create", controller.create);

route.post(
  "/create",
  upload.single("thumbnail"),
  validate.createProduct,
  controller.createProduct,
);

route.get("/edit/:id", controller.editItem);

module.exports = route;
