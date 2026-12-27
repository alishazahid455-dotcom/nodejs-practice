//core module
const path=require('path')

//external module
const express=require('express')


const hostRouter= express.Router();

//local module
const rootDir=require("../utils/path-Utils")

hostRouter.get("/add-home",(req,res,next)=>{
console.log(req.url,req.method);
res.sendFile(path.join(rootDir,"views","addHome.html"))

})
hostRouter.post("/add-home",(req,res,next)=>{

res.sendFile(path.join(rootDir,"views","homeAddes.html"))

})

module.exports=hostRouter;