import jwt from 'jsonwebtoken'
const authAdmin=async (req,res,next)=>{
       try {
         const {atoken}=req.headers
         if(!atoken)
         {
            return res.json({success:false,message:'Not authorized, login again'})
         }
        
         const token_decode=jwt.verify(atoken,process.env.JWT_SECRET)
         if(token_decode.email !== process.env.ADMIN_EMAIL || token_decode.role !== 'admin')
         {
             return res.json({success:false,message:'Not authorized, login again'})
         }
         next()
        }
           
        catch (error) 
        {
           console.error('Admin auth error:', error);
           return res.json({success:false,message:'Authentication error'})
        }
}

export default authAdmin;