const express = require("express");
const router = express.Router();
const {registration,login,home}=require("../controller/userControls");
const {verifyONE}=require("../middleware/usermiddleware")


router.post("/userRegister",registration);
router.post("/userLogin",login);
router.get("/home",verifyONE,home)

module.exports=router;