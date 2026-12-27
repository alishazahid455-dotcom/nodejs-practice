//core module
const path=require('path')
//external module
const express=require('express')
//local module
const rootDir=require('../utils/utils/path-Utils')

const contactRouter=express.Router()
contactRouter.get("/contact-us",(req,res,next)=>{
     res.sendFile(path.join(rootDir,"views","contact-us.html"))

})

contactRouter.post("/contact-us", (req,res,next)=>{
  console.log(req.body)
     res.sendFile(path.join(rootDir,"views","contact-success.html"))
})


module.exports=contactRouter;



/*Practise Set   Reuse the app from the last assignment   Parse the body of the contact-us request and log it to console.   Move the code to separate local modules and use the Express router to import and use them in app.js   Move all the html code to html files and serve them using the file helper.   Also add a 404 page for this app.   */
