import multer from "multer";

// Store files in memory and stream directly to Cloudinary to avoid filesystem issues
const storage = multer.memoryStorage();

const upload = multer({ storage });
export default upload