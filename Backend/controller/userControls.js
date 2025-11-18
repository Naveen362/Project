const db=require("../config/db");
const jwt= require("jsonwebtoken");


exports.registration=async (req,res)=>{
    const {name,email,password}=req.body;
    try{
        const [user]=await db.query("SELECT * FROM users Where email= ?",[email]);
        if(user.length>0) return res.status(400).json({message:"Email already exists"});
        const [newUser]=await db.query("INSERT INTO users (name, email, password) VALUES (?, ?, ?)",[name,email,password])
        return res.status(201).json({message:"User Registered Successfully"})
    }
    catch(err){
        return res.status(500).json({message:err.message})
    }
}

exports.login=async (req,res)=>{
    const {email,password}=req.body;
    try{
        const [users]= await db.query("SELECT * FROM users WHERE email = ?", [email]);
        if(users.length===0)return res.status(400).json({message:"Invalid User"});
        const user=users[0];
        if(password!==user.password) return res.status(400).json({message:"Password incorrect"});
        const token=jwt.sign({name:user.name,email:user.email},"SECREETKEY",{expiresIn:"8h"});
        res.status(200).json({token,message:"User Logged In SuccessFully"})
    }
    catch(err){
        res.status(500).json({message:err.message});
    }

    
}
exports.home=async (req,res)=>{
        res.json({message:"Succesfuly using website with authentication",user:req.user});
    }
