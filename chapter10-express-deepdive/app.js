console.log("app.js file is running");
//external module
const express =require('express');
const bodyParser =require('body-parser');

const app=express()

app.use((req,res,next)=>{
  console.log("first dummy middleware",req.url ,req.method)
  next();
})

app.use((req,res,next)=>{
  console.log("second dummy middleware",req.url ,req.method)
  next();
})

// app.use((req,res,next)=>{
//   console.log("third dummy middleware",req.url ,req.method)
//   res.send("<p>welcome to complete coding<p>")
// })
app.get("/",(req,res,next)=>{
  console.log("handling / for get",req.url ,req.method)
  res.send(`<p>welcome to complete coding<p>`)
})

app.get("/contact-us",(req,res,next)=>{
  console.log("handling /contact us for Get",req.url ,req.method)
  res.send(`
    <h1>plz give your details<h1>
    <form action="/contact-us" method="post">
<input type="text"  name="name"  placeholder="enter your name"/>
<input type="email"  name="email"  placeholder="enter your email"/>
<input type="submit"/>

    </form>
    `)
})
app.post("/contact-us", (req,res,next)=>{
    console.log("first handling",req.url ,req.method,req.body)
    next();
})
//parsing request(chunks wala kam)
app.use(bodyParser.urlencoded())

app.post("/contact-us", (req,res,next)=>{
    console.log("handling /contact us FOR POST",req.url ,req.method,req.body)
res.send(`<h1>we will contact you shortly<h1>`)
})

const port=3002;
app.listen(port,()=>{
console.log(`server running at address http://localhost:${port}`)
});


// Create a new project.   Install nodemon and express.   Add two dummy middleware that 
// logs request path and request method respectively.   Add a third middleware that returns
//  a response.   Now add handling using two more middleware that handle path /, a request
//  to /contact-us page.   Contact us should return a form with name and email as input
//  fields that submits to /contact-us page also.   Also handle POST incoming request
//  to /contact-us path using a separate middleware.