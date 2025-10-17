import mongoose from "mongoose";
import express from "express";
import User from "./models/userModel.js"
import cors from "cors"

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost/db2")
.then(()=>console.log("DB connected"))
.catch((err)=>console.log(err));

//create 
app.post("/users",async (req,res)=>{
    try{
        const newUser = User(req.body);
        await newUser.save();

        res.json(newUser);
    }catch(err){
        console.log(err);
        res.status(500).json({ error: "Failed to create user" });
        
    }
});

//read 
app.get("/users",async (req,res)=>{
    try{
        const existsuser =  await User.find();
        res.send(existsuser)                      

    }catch(err){
        console.log(err);
        res.status(500).json({ error: "Failed to fetch user" });
    }
});

//delete
app.delete("/users/:id",async (req,res)=>{
    try{
        const deleteuser= await User.findByIdAndDelete(req.params.id);

        if(!deleteuser){
            return res.json({message:"User not found"})
        }
        res.send({message:"User deleted"})
    }catch(err){
        console.log(err);
        res.status(500).json({ error: "Failed to fetch user" });
    }
});

//update
app.put("/users/:id",async (req,res)=>{
    try{
        const updateUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
            );

        if(!updateUser){
            return res.status(404).json({message:"User not found"})
        }
        res.json(updateUser)
        }catch(err){
            res.json({error:err.message});
    }
});

app.listen(5000,()=>console.log("port run in 5000"))