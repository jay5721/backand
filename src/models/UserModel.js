//model -->users collection bind
npm
const mongoose =require("mongoose")
const Schema = mongoose.Schema //class 

const userSchema = new Schema({
    name:{
        type:String
    },
    age:{
        type:Number
    },
    status:{
        type:Boolean
    },
    skills:[
        {
            type:String
        }
    ],
    bloodGroup:{
        type:String,
        enum:["A+","B+","A-","B-","AB+"]
    },
    address:{
        state:{
            type:String
        },
        city:{
            type:String
        }
    }
})

//userScheam -->bind --> users -->collection | table
module.exports = mongoose.model("users",userSchema)

//mongoose.model("users",userSchema)
//it will bind users table with userschema so
//db.users.find() ---> userSchema.find()