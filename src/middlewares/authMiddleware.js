const jwt = require("jsonwebtoken")
const secret = "royal"

const authMiddleware = (req,res,next)=>{

    var token = req.headers.authorization
    if(!token){
        return res.status(401).json({
            message:"token missing.."
        })
    }

    if(!token.startsWith("Bearer ")){
        return res.status(401).json({
            message:"token is not bearer token"
        })
    }

    //remove Bearer word from token
    //Bearer lkamslksamsaklsamsakmoasmsl;sm;aslmas;lsamasl;mas;samasl;mas;l
    token = token.split(" ")[1]
    try{

        //token verification using jwt
        jwt.verify(token,secret) //if verification failed it will go to catch block direclty
        next();
    }catch(err){
        return res.status(401).json({
            err:err
        })
    }

}

module.exports = authMiddleware