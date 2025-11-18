const nodemailer = require("nodemailer");
const dotenv = require("dotenv");

dotenv.config({quiet:true});
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user:"naveensaikammela143@gmail.com",
    pass:"ymwm wili kdbi izjq"
  }
});


const EnterMail=async (req,res)=>{
    const {emails,title,message}=req.body;
    if (!emails || !title || !message){
        return res.status(400).json({ message: "All fields required  to send MAILS" });
    }
    const emailers=emails.split(",");
    const mailOptions = {
    from: "naveensaikammela143@gmail.com",
    to: emailers,
    subject: title,
    text: message
  };
  try{
    await transporter.sendMail(mailOptions);
   return res.json({message:"Mails SUccssfully Send FOr All"})
  }
  catch(err){
    console.log(err);
    res.status(500).json({message:"Error sending email"})
  }


}

module.exports=EnterMail;