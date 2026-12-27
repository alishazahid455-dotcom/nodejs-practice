//first node server
const http=require('http')//node module
/*function requestlistener(req,res){
  console.log(req)
}
http.createServer(requestlistener); //requestlistener reference*/
const server=http.createServer((req,res)=>{
  console.log(req)
  process.exit();   //stop event loop
})
const port=3000

server.listen(port,()=>{
  console.log(`server running at address http://localhost:${port}`)
})