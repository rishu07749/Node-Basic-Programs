const express=require("express")
const connectToDB = require("./config/mongodb.config")
const UserRoute = require("./route/user.route")
const app=express()
app.use(express.json());



connectToDB()
app.use("/users",UserRoute)
app.listen(3000,()=>{
    console.log("server connected")
})