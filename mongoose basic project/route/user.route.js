const express=require("express");
const userModel = require("../model/user.model");
const UserRoute=express.Router()
UserRoute.get("/",async(req,res)=>{
    try{
        let users=await userModel.find({})
        res.status(200).json({msg:"User List",users})

    }catch(error){
        res.status(500).json({msg:"Something  went wrong please try again"})

    }
})
UserRoute.post("/Add-user",async(req,res)=>{
    try{
        // const{name,age,email,isMarried,location}=req.body
        console.log(req.body)
        let user=await userModel.create(req.body)
        res.status(200).json({msg:"userAdded",user})

    }catch(error){

    }

})
UserRoute.patch("/update-user/:userId",async(req,res)=>{
    try{
        const{userId}=req.params
        let user=await userModel.findById(userId)
        if(!user){
            res.status(404).json({msg:"user not found"})
        }else{
            await userModel.findByIdAndUpdate(userId,req.body)
            res.status(201).json({msg:"user update"})
        }
        res.json({msg:""})

    }catch(error){

    }
})
UserRoute.delete("/delete-user/:userId",async(req,res)=>{
    try{
        const{userId}=req.params
        let user=await userModel.findById(userId)
        if(!user){
            res.status(404).json({msg:"user not found"})
        }else{
            await userModel.findByIdAndDelete(userId)
            res.status(201).json({msg:"user deleted"})
        }
        res.json({msg:""})

    }catch(error){
        res.status(500).json({msg:"something went wrong"})

    }
})

module.exports=UserRoute;