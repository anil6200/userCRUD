const mongoose=require("mongoose");

const Userschema=new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        trim:true,
    },
    lastName:{
        type:String,
        required:true,
        trim:true,
    },
    userName:{
        type:String,
        required:true,
        unique:true,
        minLength:3,
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
    },
    phoneNumber:{
        type:String,
        required:true,

    },
    password:{
        type:String,
        required:true,
        minLength:6,
    },
    confirm_Password:{
        type:String,
        required:true,
        minLength:6
    },
},{timestamps:true});
module.exports=mongoose.model('UserRegister',Userschema);