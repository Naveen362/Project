const express = require("express");
const router = express.Router();
const NODEMAIERS=require("../controller/nodeMailer")
router.post("/send",NODEMAIERS);
module.exports=router;