//core modules

const path=require('path')

//external module
const express=require('express')
const userRouter=express.Router();
//local module
const rootDir=require("../utils/path-Utils")

userRouter.get("/",(req,res,next)=>{
console.log(req.url,req.method);
res.sendFile(path.join(rootDir,"views","home.html"))
})

module.exports=userRouter;