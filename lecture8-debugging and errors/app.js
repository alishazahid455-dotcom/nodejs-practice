const http=require('http')
const testingSyntax =require("./syntax")
const runTimee=require("./runtime")
const logical=require("./logical")

const server=http.createServer((req,res)=>{
console.log(req.url,req.method)
//testingSyntax()
//runTimee();
logical();
})
const port=3002;
server.listen(port,()=>{
console.log(`server running at address http://localhost:${port}`)
});
