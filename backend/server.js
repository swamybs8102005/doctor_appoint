import express from 'express'
import cors from 'cors'
import axios from 'axios'
import connectDB from './config/db.js';
// import 'dotenv/config'
import dotenv from 'dotenv';
import connectCloudinary from './config/cloudinary.js';
import adminRouter from './routers/adminRouter.js';
import doctorRouter from './routers/doctorRoute.js';
import userRouter from './routers/userRouter.js';
dotenv.config({
    silent:true
});
const app=express();
const port=process.env.PORT || 8000
app.use(cors());
app.use(express.json());
await connectDB();
connectCloudinary();
app.use('/api/admin',adminRouter);
app.use('/api/doctor',doctorRouter);
app.use('/api/user',userRouter);
app.get('/',(req,res)=>{
    res.send('api is working')
})
app.listen(port,()=>{
    console.log(`backend is running in the server ${port}`);
})