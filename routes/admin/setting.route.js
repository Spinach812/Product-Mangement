const express = require("express");
const router = express.Router();
const multer = require("multer");
const storageMulter = require("../../helpers/uploadMulter");
const upload = multer({ storage: storageMulter() });

const controller = require("../../controllers/admin/setting.controller");

router.get("/general", controller.general);

router.patch("/general", upload.single("logo"), controller.generalPatch);

module.exports = router;
