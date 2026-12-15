const Employee = require("../model/Employee");

const getEmployees = async (req, res) => {
  const employees = await Employee.find();
  if (!employees)
    return res.status(204).json({ message: "No employees found" });
  res.json(employees);
};

const postEmployee = async (req, res) => {
  if (!req?.body?.firstname || !req?.body?.lastname) {
    return res
      .status(400)
      .json({ message: "Firstname and lastname are required." });
  }
  try {
    const result = await Employee.create({
      firstname: req.body.firstname,
      lastname: req.body.lastname,
    });
    res.status(201).json(result);
  } catch (err) {
    console.log(err);
  }
};

const putEmployee = async (req, res) => {
  if (!req?.body?.id)
    return res.status(400).json({ message: "Employee id is required" });
  const employee = Employee.findOne({ _id: req.body.id }).exec();
  if (!employee) {
    res
      .status(400)
      .json({ message: `Employee ID - ${req.body.find} is not found` });
  }
  if (req.body.firstname) employee.firstname == req.body.firstname;
  if (req.body.lastname) employee.lastname == req.body.lastname;
  const result = await employee.save();

  res.status(201).json(result);
};

const deleteEmployee = async (req, res) => {
  if (!req?.body?.id)
    return res.status(400).json({ message: "Employee id is required" });
  const employee = Employee.findOne({ _id: req.body.id }).exec();
  if (!employee) {
    res
      .status(400)
      .json({ message: `Employee ID - ${req.body.id} is not found` });
  }
  const result = await employee.deleteOne();
  res.status(201).json(data.employees);
};

const getEmployeeById = async (req, res) => {
  if (!req?.params?.id)
    return res.status(400).json({ message: "Employee ID required." });
  const employee = await Employee.findOne({ _id: req.params.id }).exec();
  if (!employee) {
    res
      .status(204)
      .json({ message: `No employee matches ID ${req.params.id}.` });
  }
  res.json(employee);
};

module.exports = {
  getEmployees,
  postEmployee,
  putEmployee,
  deleteEmployee,
  getEmployeeById,
};
