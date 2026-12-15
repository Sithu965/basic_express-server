const bcrypt = require("bcrypt");
const User = require("../model/User");

const createNewUser = async (req, res) => {
  const { user, pwd } = req.body;
  if (!user || !pwd)
    return res
      .status(400)
      .json({ message: "Both username and password are required" });
  // check for duplicate usernames in the db
  const duplicate = await User.findOne({ username: user }).exec();
  if (duplicate) return res.sendStatus(409);
  try {
    // hashed password
    const hasedPwd = await bcrypt.hash(pwd, 10);
    //create and store the new user
    const result = await User.create({
      username: user,
      password: hasedPwd,
    });
    console.log(result);
    res.status(201).json({ success: `New User ${user} has been created.` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { createNewUser };
