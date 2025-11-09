const mongoose=require("mongoose")
const connectToDB=async()=>{
    try{
         await mongoose.connect("mongodb://127.0.0.1:27017/mongoosetest")
            console.log("coonect db")

    }catch(error){
        console.log("error in connecting db" )
        console.log(error)
    }
  
}
module.exports=connectToDB;