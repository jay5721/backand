const cloudinary = require('cloudinary').v2;
require("dotenv").config()
const uploadToCloud = async(path)=>{

    cloudinary.config({
        api_key:process.env.CLOUDINARY_API_KEY,
        api_secret:process.env.CLOUDINARY_API_SECRET,
        cloud_name:process.env.CLOUDINARY_BUKET_NAME
    })

    const response = await cloudinary.uploader.upload(path)
    return response;
}
module.exports = uploadToCloud
