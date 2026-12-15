const verifyRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.roles) return res.sendStatus(401);
    const rolesList = req.roles;
    const allowedRolesList = [...allowedRoles];
    const result = rolesList
      .map((role) => allowedRolesList.includes(role))
      .find((bool) => bool === true);
    if (!result) return res.sendStatus(401);
    next();
  };
};

module.exports = verifyRoles;
