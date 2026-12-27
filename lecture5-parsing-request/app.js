const http=require('http')//node module
const requestHandler=require("./chunk")
const server=http.createServer(requestHandler);

const port=3000

server.listen(port,()=>{
  console.log(`server running at address http://localhost:${port}`)
})