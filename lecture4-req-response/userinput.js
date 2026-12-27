//first node server
const http=require('http')//node module
const fs=require('fs');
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
    res.write('<body><h1>enter your details:</h1>')
res.write('<form action="/submit-details" method="POST">')
res.write('<input type="text" name="username" placeholder="enter your name"><br>')
res.write('<label for="male">male</label>')
res.write('<input type="radio"  id="male" name="gender" value="male"/>')

res.write('<label for="female">female</label>')
res.write('<input type="radio"  id="female" name="gender" value="female"/>')
res.write('<br><input type="submit" value="submit">')

res.write('</form>')


      res.write('</body>')
    res.write('</html>')
    return res.end();

  }
  else if(req.url.toLowerCase()==="/submit-details" && req.method=="POST"){
    fs.writeFileSync('user.txt','alisha zahid')
  res.statusCode=302;
  res.setHeader('Location','/')
  return res.end();
  }
res.setHeader('content-type','text/html')
    res.write('<html>')
  res.write('<head><title>complete coding</title></head>')
    res.write('<body><h1>like/share.subscribe</h1></body>')
    res.write('</html>')
    return res.end();
})
const port=3000

server.listen(port,()=>{
  console.log(`server running at address http://localhost:${port}`)
})