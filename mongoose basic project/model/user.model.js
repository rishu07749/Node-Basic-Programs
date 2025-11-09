const mongoose=require("mongoose")
const userSchema=new mongoose.Schema(
    {
        name:String,
        age:Number,
        email:String,
        isMarried:Boolean,
        location:String
    }
)
const userModel=mongoose.model("User",userSchema);
module.exports=userModel;