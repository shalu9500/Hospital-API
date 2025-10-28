const mongoose = require("mongoose")

const doctorSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    }
});


const userModel = mongoose.model("entry",doctorSchema);

module.exports={userModel};