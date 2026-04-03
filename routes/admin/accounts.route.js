const express = require("express");
const multer = require("multer");
const router = express.Router();
const storageMulter = require("../../helpers/uploadMulter");
const upload = multer({ storage: storageMulter() });

const controller = require("../../controllers/admin/accounts.controller");

const validate = require("../../validate/admin/account.validate");

router.get("/", controller.index);

router.get("/create", controller.create);

router.post(
  "/create",
  upload.single("avatar"),
  validate.createPost,
  controller.createPost,
);

router.get("/edit/:id", controller.edit);

router.post(
  "/edit/:id",
  upload.single("avatar"),
  validate.createPost,
  controller.editPatch,
);

module.exports = router;
