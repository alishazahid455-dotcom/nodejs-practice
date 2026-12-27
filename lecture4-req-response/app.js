//first node server
const http=require('http')//node module
/*function requestlistener(req,res){
  console.log(req)
}
http.createServer(requestlistener); //requestlistener reference*/
const server=http.createServer((req,res)=>{
  console.log(req.url,req.method,req.headers)
  
  if(req.url==='/'){
res.setHeader('content-type','text/html')
   res.write('<html>')
  res.write('<head><title>complete coding</title></head>')
    res.write('<body><h1>welcome to home</h1></body>')
    res.write('</html>')
    return res.end();

  }
  else if(req.url==='/products'){
res.setHeader('content-type','text/html')
    res.write('<html>')
  res.write('<head><title>complete coding</title></head>')
    res.write('<body><h1>see our products</h1></body>')
    res.write('</html>')
  return res.end();

  }else{
    res.setHeader('content-type','text/html')
  res.write('<html>')
  res.write('<head><title>complete coding</title></head>')
    res.write('<body><h1>like/share /subscribe</h1></body>')
    res.write('</html>')
res.end();
  }
})
const port=3000

server.listen(port,()=>{
  console.log(`server running at address http://localhost:${port}`)
})