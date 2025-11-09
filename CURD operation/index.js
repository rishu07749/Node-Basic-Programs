const fs=require("fs")
const express=require("express")
const app=express()
app.use(express.json())
app.get("/test",(req,res)=>{
    res.json({msg: "This is test route"})
})
app.get("/all-courses",(req,res)=>{
    let data=JSON.parse(fs.readFileSync("./db.json","utf-8"));
    // console.log(data.courses)
    let courses=data.courses;
    res.status(200).json({msg:"this is data",courses})
})
app.get("/course/:id",(req,res)=>{

})
app.get("/course",(req,res)=>{
    //?title=Intro to express
    //{title:'Intro to express'}
    //http://localhost:3000/course?title=Intro to express
    console.log(req.query)
    res.json({msg:"Course"})
})
app.post("/add-courses",(req,res)=>{
    let newCourses=req.body;
    // console.log(newCourses)
     let data=JSON.parse(fs.readFileSync("./db.json","utf-8"));
    // console.log(data.courses)
    let courses=data.courses;
    let id=courses[courses.length-1].id+1;
    newCourses={...newCourses,id}
    console.log(newCourses)
    courses.push(newCourses);
    fs.writeFileSync("./db.json",JSON.stringify(data))
    res.status(200).json({msg:"New Courses Added"})
})
app.put("/update/:id",(req,res)=>{
    let id =req.params.id
    let updatedCourse=req.body
    let data=JSON.parse(fs.readFileSync("./db.json","utf-8"));
    let courses=data.courses;
    let index=courses.findindex((course)=>course.id==id);
    if(index==-1){
        res.status(404).json({msg:"course not found"})
    }else{
        let updatedCourse=courses.map((el,i)=>{
            if(el.id==id){
                return {...el,...updatedCourse}
            }else{
                return el
            }
        })
        data.courses=updatedCourse
            fs.writeFileSync("./db.json",JSON.stringify(data))

         res.status(200).json({msg:"courses updated "})
    }

    

})
app.delete("/update/:id",(req,res)=>{
    let id =req.params.id
    let updatedCourse=req.body
    let data=JSON.parse(fs.readFileSync("./db.json","utf-8"));
    let courses=data.courses;
    let index=courses.findindex((course)=>course.id==id);
    if(index==-1){
        res.status(404).json({msg:"course not found"})
    }else{
        let updatedCourse=courses.filter((el,i)=>{
            
            return el.id!=id
        })
        data.courses=updatedCourse
            fs.writeFileSync("./db.json",JSON.stringify(data))

         res.status(200).json({msg:"courses deleted "})
    }

    

})
app.listen(3000,()=>{
    console.log("server is started")
})