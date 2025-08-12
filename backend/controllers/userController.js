import validator from 'validator';
import bcrypt from 'bcrypt';
import userModel from '../models/userModel.js';
import jwt from 'jsonwebtoken';
import { v2 as cloudinary } from 'cloudinary'

// Register
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate fields
    if (!name || !email || !password) {
      return res.json({ success: false, message: 'Missing details' });
    }
    if (!validator.isEmail(email)) {
      return res.json({ success: false, message: 'Enter a valid email' });
    }

    // Check if user exists
    const exist = await userModel.findOne({ email });
    if (exist) {
      return res.json({ success: false, message: 'User email already exists' });
    }

    if (password.length < 8) {
      return res.json({ success: false, message: 'Enter a stronger password' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Save user
    const newUser = new userModel({
      name,
      email,
      password: hashedPassword
    });
    const user = await newUser.save();

    // Generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({ success: true, token });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// Login
export const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({ success: false, message: 'Missing details' });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: 'User does not exist' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: 'Incorrect password' });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
    res.json({ success: true, token });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


export const getProfile = async (req, res) => {
  try {
    // const {userId}=req.body;
    const userId = req.user.id;
    const userData = await userModel.findById(userId).select('-password');
    if (!userData) {
      return res.json({ success: false, message: 'User not found' })
    }
    res.json({ success: true, userData })

  }
  catch (error) {
    res.json({ success: false, message: error.message })
  }
}


// export const updateProfile = async (req, res) => {
//   try {
//     const userId = req.user.id;  // from auth middleware

//     const {name, phone, address, dob, gender } = req.body;
//     const imageFile = req.file;

//     if (!name || !phone || !address || !dob || !gender) {
//       return res.json({ success: false, message: 'Missing fields' });
//     }

//     const data = await userModel.findByIdAndUpdate(
//       userId,
//       { name, phone, address: JSON.parse(address), dob, gender }
//     );

//     if (imageFile) {
//       // Upload image logic here
//       // ...
//     }

//     res.json({ success: true, message: 'User profile updated' });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };



export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id; // from auth middleware

    const { name, phone, address, dob, gender } = req.body;
    const imageFile = req.file;

    // Basic validation
    if (!userId || !name || !phone || !address || !dob || !gender) {
      return res.json({ success: false, message: 'Missing fields' });
    }

    let parsedAddress;
    try {
      parsedAddress = JSON.parse(address);
    } catch (err) {
      return res.json({ success: false, message: 'Invalid address format' });
    }

    // Update basic fields
    const updatedUser = await userModel.findByIdAndUpdate(
      userId,
      { name, phone, address: parsedAddress, dob, gender },
      { new: true } // Return the updated document
    );

    // If image uploaded, handle upload to cloudinary and update image URL
    if (imageFile) {
      const uploadResult = await cloudinary.v2.uploader.upload_stream(
        { resource_type: 'image' },
        async (error, result) => {
          if (error) {
            console.error('Cloudinary upload error:', error);
            return res.json({ success: false, message: 'Image upload failed' });
          }

          // Update user's image URL
          await userModel.findByIdAndUpdate(userId, { image: result.secure_url });
          // Respond success after upload
          return res.json({ success: true, message: 'Profile updated with image', user: updatedUser });
        }
      );

      // Pipe buffer to cloudinary upload_stream
      if (req.file && req.file.buffer) {
        require('streamifier').createReadStream(req.file.buffer).pipe(uploadResult);
      } else {
        return res.json({ success: false, message: 'No image file buffer found' });
      }
      return; // wait for callback response, so exit here
    }

    // No image upload case, just respond success
    res.json({ success: true, message: 'User profile updated', user: updatedUser });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: error.message });
  }
};