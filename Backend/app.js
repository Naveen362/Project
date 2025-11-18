const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const MailRoute=require("./routes/mailRoute")
dotenv.config({quiet:true});
const app = express();
const userRoutes=require("./routes/userRoutes");
app.use(express.json());
app.use(cors());
app.use("/user",userRoutes);

app.use("/mail",MailRoute);
app.listen(5000,()=>{
    console.log("Server IS working")
})