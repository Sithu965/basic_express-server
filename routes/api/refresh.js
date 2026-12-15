const express = require("express");
const router = express.Router();

const {
  handleRefreshToken,
} = require("../../controller/refreshTokenController");

router.route("/").post(handleRefreshToken);

module.exports = router;
