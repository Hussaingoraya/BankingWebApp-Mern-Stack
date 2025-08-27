const  mongoose =require('mongoose');
const employeeSchema = new mongoose.Schema({
    profile: { type: String, required: true }, // image or file path
    fullname: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    address: { type: String, required: true },
    isActive : {type : Boolean , default: true}
},
    { timestamps: true }
)

module.exports = mongoose.model('Employee', employeeSchema)