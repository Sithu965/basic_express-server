const express = require("express");
const router = express.Router();

const { createNewUser } = require("../../controller/registerController");

router.route("/").post(createNewUser);

module.exports = router;
