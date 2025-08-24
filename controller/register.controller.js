
const { response } = require('express');
const UserRegister = require('../Models/register.model');

exports.UserRegistration = async (request, response) => {
    try {
        const { firstName, lastName, userName, email, phoneNumber, password, confirm_Password } = request.body;
        if (password !== confirm_Password) {
            return response.status(400).json({
                success: false,
                message: "Password does not match"
            });
        }
        const signup = await UserRegister.create({ firstName, lastName, userName, email, phoneNumber, password, confirm_Password });
        response.status(201).json({
            success: true,
            signup: signup,
            message: "User Registered"

        })

    } catch (e) {
        response.status(500).json({
            success: false,
            message: e.message
        })
    }
};

exports.getAllUsers = async (request, response) => {
    try {

        const user = await UserRegister.find();

        response.status(200).json({
            success: true,
            userData: user,
            message: "All User Data"

        })

    } catch (e) {
        response.status(500).json({
            success: false,
            message: e.message
        })
    }
}

exports.deleteUser = async (request, response) => {
    try {
        await UserRegister.findByIdAndDelete(request.params.id);
        response.status(200).json({
            message: "User details is deleted"
        })
    } catch (e) {
        response.status(500).json({
            success: false,
            message: e.message
        })
    }
}
exports.updateUser = async (request, response) => {
    try {

        const updateUser = await UserRegister.findByIdAndUpdate(request.params.id,request.body,{new:true});
        response.status(201).json({
            success: true,
            message: "Updated",
            updateUser:updateUser
        })

    }catch(e){
        response.status(500).json({
            success:false,
            message:e.message,
        });
    }
}