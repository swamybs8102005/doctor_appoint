
import validator from 'validator'
import bcrypt, { genSalt } from 'bcrypt'
import {v2 as cloudinary} from 'cloudinary'
import doctorModel from '../models/doctorModel.js';
import { Readable } from 'stream'
import jwt from 'jsonwebtoken'
// Api for adding doctor
export const addDoctor=async (req,res)=>{
    try 
    {
        const {name,email,password,speciality,degree,experience,about,fee,address}=req.body;
        const imageFile=req.file

        console.log({name,email,password,speciality,degree,experience,about,fee,address})
        console.log('Image file:', imageFile)
        
        if(!imageFile) {
            return res.json({success:false,message:'Image file is required'})
        }
        
         if(!name ||!email || !password || !speciality || !degree || !experience || !about|| !fee || !address)
         {
             return res.json({success:false,message:'Missing details'})
         }
         if(!validator.isEmail(email))
         {
            return res.json({success:false,message:'Please enter a valid email'})
         }
         if(password.length < 8)
         {
            return res.json({success:false,message:'Please enter a valid password'})

         }
         const salt=await bcrypt.genSalt(10)
          const hashedPassword=await bcrypt.hash(password,salt)

         // Safely parse address
         let parsedAddress = address
         if (typeof address === 'string') {
           try {
             parsedAddress = JSON.parse(address)
           } catch (e) {
             return res.json({success:false,message:'Invalid address JSON'})
           }
         }

         // Upload image buffer to Cloudinary using stream to avoid filesystem paths
         const imageUpload = await new Promise((resolve, reject) => {
           const uploadStream = cloudinary.uploader.upload_stream(
             { resource_type: 'image' },
             (error, result) => {
               if (error) return reject(error)
               resolve(result)
             }
           )
           Readable.from(imageFile.buffer).pipe(uploadStream)
         })

         const imageUrl=imageUpload.secure_url;
         console.log(imageUrl)
         const doctorData={
            name,
            email,
            password:hashedPassword,
            speciality,
            degree,
            experience,
            about,
            fees: Number(fee),
            address: parsedAddress,
            image: imageUrl,
            date:Date.now()
         }
        const newDoctor=new doctorModel(doctorData);
        await newDoctor.save();
        res.json({success:true,message:'Doctor added'})

    } 
    catch (error) 
    {
        console.log(error);
        res.json({success:false,message:error.message})

    }
}

export const adminLogin=async (req,res)=>{
    try 
    {
      const {email,password}=req.body;
      if(email===process.env.ADMIN_EMAIL && password===process.env.ADMIN_PASSWORD)
      {
        const token=jwt.sign({ email, role: 'admin' }, process.env.JWT_SECRET)
        res.json({success:true,token})
      }
      else
      {
        res.json({success:false,message:'Invalid credentials'})
      }
    } 
    catch (error) 
    {
        console.log(error);
        res.json({success:false,message:error.message})
    }
}

export const getAllDoctors=async(req,res)=>{
    try 
    {
          const doctors=await doctorModel.find({}).select('-password');
          res.json({success:true,doctors})
      
    } 
    catch (error) 
    {
      console.log(error);
        res.json({success:false,message:error.message})
    }
}



  export default {addDoctor,getAllDoctors}