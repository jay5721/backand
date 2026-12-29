const { encryptPassword, comparePassword } = require("../utils/BcryptUtils")
const userSchema = require("../models/UserModel")
const mailSend = require("../utils/MailUtils")
const uploadToCloud = require("../utils/CloudinaryUtils")


// Get all users
const getUsers = async(req,res)=>{

    const users = await userSchema.find().select("-password")

    res.json({
        message:"users found",
        data:users
    })
}


// Get user by ID
const getUserById = async(req,res)=>{

    const id = req.params.id;

    const foundUser = await userSchema
        .findById(id)
        .select("-password")

    res.json({
        message:"user found by id",
        data:foundUser
    })
}


// Add user with multiple file upload
const addUser = async(req,res)=>{

    try{

        if(typeof req.body.password !== "string" || !req.body.password){
            return res.status(400).json({
                message:"password is required"
            })
        }

        const files = req.files || []

        const cloudinaryResponse = await Promise.all(
            files.map((file)=>uploadToCloud(file.path))
        )

        const urls = cloudinaryResponse.map(
            (file)=>file.secure_url
        )

        // Password hashing using BcryptUtils
        req.body.password = await encryptPassword(req.body.password)

        // User data
        const data = {
            ...req.body
        }

        if(urls.length > 0){
            data.imageURL = urls[0]
            data.thumbnails = urls
        }

        // Insert user
        const savedUser = await userSchema.insertOne(data)

        const userData = savedUser.toObject()
        delete userData.password

        // await mailSend(savedUser.email,
        // "WELCOME MAIL","WELCOME TO OUR JOB PORTAL")

        res.json({
            message:"data saved.",
            data:userData
        })

    }catch(err){

        console.log(err)

        res.status(500).json({
            message:"error while adding user"
        })
    }
}


// Delete user
const deleteUser = async(req,res)=>{

    try{

        const userAfterDelete = await userSchema
            .findByIdAndDelete(req.params.id)
            .select("-password")

        res.json({
            message:"user deleted",
            data:userAfterDelete
        })

    }catch(err){

        res.status(500).json({
            message:"error while deleting user"
        })
    }
}


// Update user
const updateUser = async(req,res)=>{

    const id = req.params.id;
    const data = req.body;

    try{

        if(data.password !== undefined){

            if(typeof data.password !== "string" || !data.password){
                return res.status(400).json({
                    message:"invalid password"
                })
            }

            data.password = await encryptPassword(data.password)
        }

        const userafterupdate = await userSchema
            .findByIdAndUpdate(id,data,{
                new:true,
                runValidators:true
            })
            .select("-password")

        res.json({
            message:"user updated.",
            data:userafterupdate
        })

    }catch(err){

        res.status(500).json({
            message:"error while updating user."
        })
    }
}


// Login user
const loginUser = async(req,res)=>{

    try{

        const {email,password} = req.body;

        if(typeof email !== "string" || typeof password !== "string"){
            return res.status(400).json({
                message:"email and password are required"
            })
        }

        const foundUserFromEmail = await userSchema
            .findOne({email:email})
            .select("+password")

        if(foundUserFromEmail){

            const isMatch = await comparePassword(
                password,
                foundUserFromEmail.password
            )

            if(isMatch){

                const userData = foundUserFromEmail.toObject()
                delete userData.password

                return res.status(200).json({
                    message:"user login success",
                    data:userData
                })
            }
        }

        res.status(401).json({
            message:"invalid credentials"
        })

    }catch(err){

        res.status(500).json({
            message:"error while login"
        })
    }
}


module.exports = {
    getUsers,
    getUserById,
    addUser,
    deleteUser,
    updateUser,
    loginUser
}