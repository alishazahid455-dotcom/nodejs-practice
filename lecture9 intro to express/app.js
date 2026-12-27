//external module
const express =require('express');
//local module
const requestHandler=require("./userinput")

const app=express()//express function

//add middleware (order imp)
app.get("/",(req,res,next)=>{
  console.log("came in first middleware",req.url,req.method)
  //res.send("<p>came from first middleware<p>") //ager ya chl gaya tu second middleware ni chly ga server crash hu jaye ga ku k response tu send hu gaya tu mtlb bas yahi end hu gaya ya 
  next();
})

app.post("/submit-details",(req,res,next)=>{
  console.log("came in second middleware",req.url,req.method)
  res.send("<P>welcome to complete coding</P>")
})
//add second middleware
app.use("/",(req,res,next)=>{
  console.log("came in another middleware",req.url,req.method)
  res.send("<P>came in another middleware</P>")
})



const port=3002;
app.listen(port,()=>{
console.log(`server running at address http://localhost:${port}`)
});


//sab a phely express ma module banaty phr express function ko execute kerty
//get ,post ,path handling routes hain 
//get,post specific path hi match kery ga 
//use wild card hutta sabko match kerta