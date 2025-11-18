const jwt=require("jsonwebtoken");

exports.verifyONE=(req,res,next)=>{
    const token=req.headers.authorization?.split(" ")[1];
    if(!token) return res.status(400).json({message:"Acces Denied ,token is no there"});
    try{
        const user=jwt.verify(token,"SECREETKEY");
        req.user=user;
        next();
    }
    catch(err){
        return res.status(400).json({message:"Invalid Token or Expired ONE"});
    }
}