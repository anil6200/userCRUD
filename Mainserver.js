const express=require('express');
const app=express();
app.use(express.json());
require('dotenv').config();
const dbConnect=require('./config/database');


const PORT=process.env.PORT ||1000;
const route=require('./routes/register.route');
app.use('/api',route);

app.listen(PORT,()=>{
    console.log(`Port Started at ${PORT}`)
    dbConnect();
})

app.get('/',(request,response)=>{
    console.log("Default Route")
})