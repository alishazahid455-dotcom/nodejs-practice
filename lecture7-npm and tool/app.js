const http=require('http')

const server=http.createServer((req,res)=>{
console.log(req)
res.end("hello nodemon")
})
const port=3001;
server.listen(port,()=>{
console.log(`server running at address http://localhost:${port}`)
});
