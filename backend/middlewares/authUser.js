// import jwt from 'jsonwebtoken'
// const authUser=async (req,res,next)=>{
//        try {
//          const {token}=req.headers
//          if(!token)
//          {
//             return res.json({success:false,message:'Not authorise login again'})
//          }
        
//          const token_decode=jwt.verify(token,process.env.JWT_SECRET)
//          req.body.userId=token_decode.id
//          next()
//         }
           
//         catch (error) 
//         {
//         return res.json({success:false,message:error.message})
//        }
// }

// export default authUser;



import jwt from 'jsonwebtoken';

const authUser = async (req, res, next) => {
  try {
    const { token } = req.headers;

    if (!token) {
      return res.json({
        success: false,
        message: 'Not authorized, please login again'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to req.user (safe for GET and POST)
    req.user = { id: decoded.id };

    next();
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};

export default authUser;
