const express = require("express");
const router = express.Router();
const {
  getEmployees,
  getEmployeeById,
  postEmployee,
  putEmployee,
  deleteEmployee,
} = require("../../controller/employeesController");
const ROLES_LIST = require("../../config/roles_list");
const verifyRoles = require("../../middleware/verifyRoles");

router
  .route("/")
  .get(getEmployees)
  .post(verifyRoles(ROLES_LIST.Editor, ROLES_LIST.Admin), postEmployee)
  .put(verifyRoles(ROLES_LIST.Admin, ROLES_LIST.Editor), putEmployee)
  .delete(verifyRoles(ROLES_LIST.Admin), deleteEmployee);

router.route("/:id").get(getEmployeeById);

module.exports = router;
