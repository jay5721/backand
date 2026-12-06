// model --> employee collection bind

const mongoose = require("mongoose");
const Schema = mongoose.Schema; // class

const employeeSchema = new Schema({
    id: Number,
    name: String,
    age: Number,
    salary: Number,
    department: String,
    email: String,
    status: Boolean
});

// employeeSchema --> bind --> employees --> collection | table
module.exports = mongoose.model("employees", employeeSchema);

// mongoose.model("employees", employeeSchema)
// It will bind employees collection with employeeSchema so

// db.employees.find() ---> employeeSchema.find()