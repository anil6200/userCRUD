const express=require('express');
const {UserRegistration , getAllUsers,deleteUser,updateUser}=require('../controller/register.controller');
const router=express.Router();

router.post('/signup',UserRegistration);
router.get('/allUser',getAllUsers);
router.delete('/delete/:id',deleteUser);
router.put('/update/:id',updateUser);
module.exports=router;
