// const testMiddleware = (req,res,next)=>{

//     var coutry = "USA"
//     if(coutry=="INDIA"){
//         next()
//     }
//     else{
//         res.json({
//             message:"invalid region"
//         })
//     }

// }

// module.exports = testMiddleware


const testMiddleware =(coutry)=>(req,res,next)=>{


    if(coutry=="INDIA"){
        next()
    }
    else{
        res.json({
            message:"invalid region"
        })
    }

}

module.exports = testMiddleware