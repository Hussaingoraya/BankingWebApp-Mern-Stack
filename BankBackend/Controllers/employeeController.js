const Employee = require("../Models/Employee");
// const transporter = require('../middlewares/Mailer')
const fs = require("fs");
const path = require("path");


const createEmployee = async (req, res) => {
    try {
        console.log("Incoming body:", req.body);
        if (req.body.isActive !== undefined) {
  req.body.isActive = req.body.isActive === "true"; // 👈 convert to real boolean
}

        const { fullname, mobile, email, password, address , isActive} = req.body;

        const employee = new Employee({
            fullname,
            mobile,
            email,
            password,
            address,
            isActive,
            profile: req.file ? `/images/${req.file.filename}` : null
        });

        await employee.save();
        // await transporter.sendMail({
        //     from: `"Company HR" <${process.env.EMAIL_USER}>`,
        //     to: email,
        //     subject: "Welcome to the Company 🎉",
        //     text: `Hi ${fullname},\n\nYour employee account has been created successfully.\n\nEmail: ${email}\nPassword: ${password}\n\nBest regards,\nCompany HR`,
        // });
        res.status(200).json({ message: "Employee Added", employee });
    } catch (error) {
        console.error("Error creating employee:", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
};


const getEmployee = async (req, res) => {
    try {
        const employee = await Employee.find()
        res.status(200).json(employee)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: 'No Employee Found' })

    }

}
const getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id)
        if (!employee) return res.status(404).json({ message: "Employee not found" });
        res.json(employee);

    } catch (error) {
        res.status(500).json({ message: error.message });

    }
}
const updateEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!employee) {
            res.status(404).json({ message: 'No employee Found with this ID' })

        }
        if (req.body.isActive !== undefined) {
  req.body.isActive = req.body.isActive === "true"; // 👈 convert to real boolean
}
        res.status(200).json({ message: 'Employee Updated', employee })
    } catch (error) {
        res.status(400).json({ message: error.message });

    }
}

const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id)
        if (!employee) {
            res.status(404).json({ message: 'No employee with this id ' })


        }
        // If employee has a profile image, remove it from /public/images
        if (employee.profile) {
            const imagePath = path.join(__dirname, "../public", employee.profile);

            fs.unlink(imagePath, (err) => {
                if (err) {
                    console.error("Error deleting image:", err.message);
                } else {
                    console.log("Deleted image:", imagePath);
                }
            });
        }
        res.status(200).json({ message: 'Employee Deleted', employee })
    } catch (error) {
        res.status(400).json({ message: error.message });

    }

}
module.exports = {
    createEmployee,
    getEmployee,
    getEmployeeById,
    updateEmployee,
    deleteEmployee
}
