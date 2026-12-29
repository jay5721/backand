const router = require("express").Router()
const userController = require("../controllers/UserController")
const testMiddleware = require("../middlewares/testMiddleware")
const upload = require("../middlewares/uploadMiddleware")

// router.get("/users",async(req,res)=>{
//     //logic
// })
//localhost:3000/users
//router.get("/users",testMiddleware,userController.getUsers) //non param middleware
router.get("/users",testMiddleware("usa"),userController.getUsers)
//localhost:3000/user/6afbfe402efb2ff61bf998ae
router.get("/user/:id",userController.getUserById)


//router.post("/user",upload.single("file"), userController.addUser) //please comment it for single image
router.post("/user",upload.array("file",5), userController.addUser) //keep it for multipule
//localhost:3000/user/y82u2ipkslsasassass
router.delete("/user/:id",userController.deleteUser)

router.put("/user/:id",userController.updateUser)

router.post("/login",userController.loginUser)
module.exports = router