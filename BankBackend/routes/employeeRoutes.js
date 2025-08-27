const express = require("express");
const { createEmployee, getEmployee,
    getEmployeeById,
    updateEmployee,
    deleteEmployee } = require("../Controllers/employeeController");
const upload = require('../middlewares/Upload')


const router = express.Router();

router.post("/", upload.single("profileImage"), createEmployee);
router.get("/", getEmployee);
router.get("/:id", getEmployeeById);
router.put("/:id", upload.single("profileImage"), updateEmployee);
router.delete("/:id", deleteEmployee);

module.exports = router; 
