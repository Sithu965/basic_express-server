const User = require("../model/User");

const logoutHandler = async (req, res) => {
  const cookies = req.cookies;
  if (!cookies.jwt) return res.sendStatus(201);
  const refreshToken = cookies.jwt;
  const foundUser = await User.findOne({ refreshtoken: refreshToken }).exec();
  if (!foundUser) {
    res.clearCookie("jwt", { httpOnly: true }); // sameSite: "None", secure: true
    return res.sendStatus(204);
  }
  const newRefreshTokenArray = foundUser.refreshtoken.filter(
    (rt) => rt !== refreshToken
  );
  foundUser.refreshtoken = newRefreshTokenArray;
  const result = await foundUser.save();
  console.log(result);
  res.clearCookie("jwt", { httpOnly: true });
  res.sendStatus(204);
};

module.exports = { logoutHandler };
