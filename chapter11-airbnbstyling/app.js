//core module

const path=require('path')

//external module
const express=require('express')
const rootDir=require("./utils/path-Utils")

const app=express()

//local module
const userRouter=require('./routes/userRouter')
const hostRouter=require('./routes/hostRouter')

app.use(express.static(path.join(rootDir,"public")))  //middleware




app.use(express.urlencoded());
app.use(userRouter)
app.use("/host",hostRouter)


app.use((req,res,next)=>{
res.sendFile(path.join(rootDir,"views","404.html"))
})


const port=3002;
app.listen(port,()=>{
console.log(`server running at address http://localhost:${port}`)
});


//ordering matter in error 404 setting