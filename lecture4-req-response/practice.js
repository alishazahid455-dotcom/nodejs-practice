//understandig request obj,routing request,

const http=require('http')
const server=http.createServer((req,res)=>{
console.log(req.url ,req.method);
if (req.url==="/home"){    //request routing 
  res.write('<h1>welcome to home</h1>')
  return res.end();
}else if (req.url==="/men"){
  res.write('<h1>welcome to men page</h1>')
  return res.end();
}else if (req.url==="/women"){
  res.write('<h1>welcome to women</h1>')
  return res.end();
}else if (req.url==="/kids"){
  res.write('<h1>welcome to kid</h1>')
  return res.end();
}else if (req.url==="/cart"){
  res.write('<h1>welcomw to cart</h1>')
  return res.end();
}


res.write(`
  <html lang="en">
<head>
  
  <title>mintra</title>
</head>
<body>
  <header>
    <nav>
      <ul>
        <li> <a href="/home">home</a></li>
        <li> <a href="/men">men</a></li>
        <li> <a href="/women">women</a></li>
        <li> <a href="/kids">kids</a></li>
        <li> <a href="/cart">cart</a></li>

      </ul>
    </nav>
  </header>
</body>
</html>
`)
res.end();
})
server.listen(3000)
  console.log(`server running at address http://localhost:3000`)
