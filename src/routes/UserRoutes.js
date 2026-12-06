const router = require("express").Router()
const userController = require("../controllers/UserController")

// router.get("/users",async(req,res)=>{
//     //logic
// })
//localhost:3000/users
router.get("/users",userController.getUsers)
//localhost:3000/user/6afbfe402efb2ff61bf998ae
router.get("/user/:id",userController.getUserById)


router.post("/user",userController.addUser)
//localhost:3000/user/y82u2ipkslsasassass
router.delete("/user/:id",userController.deleteUser)

router.put("/user/:id",userController.updateUser)
module.exports = router