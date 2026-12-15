const express = require("express");
const router = express.Router();

const { logoutHandler } = require("../../controller/logoutController");

router.route("/").post(logoutHandler);

module.exports = router;
