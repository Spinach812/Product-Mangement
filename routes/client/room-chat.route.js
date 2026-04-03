const express = require("express");
const router = express.Router();

const controller = require("../../controllers/client/roomChar.controller");

router.get("/", controller.roomChat);

router.get("/create", controller.create);

module.exports = router;
