const sumRequestHandler = require('./sum');
const requestHandler=(req,res)=>{
console.log(req.url,req.method)
  if(req.url==='/'){
res.setHeader('content-type','text/html')
    res.write(`
    <html>
  <head><title>practice set</title></head>
  <body>
  <h1>welcome to calculator</h1>
  <a href="/calculator">go to calculator</a>
</body>
</html>
`);
return res.end();

}
else if(req.url.toLowerCase()==="/calculator"){
  res.setHeader('content-type','text/html')
    res.write(`
    <html>
  <head><title>practice set</title></head>
  <body>
  <h1>here is the calculator</h1>
  <form action="/calculate-result"  method="post">
  <input type="text" name="first" placeholder="first num"/>
    <input type="text" name="second" placeholder="second num"/>
    <input type="submit"  value="sum">
</form>
</body> 
</html>
`);
return res.end();

}
else if(req.url==="/calculate-result" && req.method==="POST"){
 return sumRequestHandler(req,res)
}

res.setHeader('content-type','text/html')
    res.write(`
    <html>
  <head><title>practice set</title></head>
  <body>
  <h1>404 page not found</h1>
  <a href="/">go to home</a>
</body>
</html>
`);
return res.end();

}
exports.requestHandler=requestHandler;


/*Practice Set: Create a Calculator
Main Steps
Initialize Project: Create a new Node.js application called "Calculator".

Home Route (/): Display a welcome message and include a link leading to the calculator page.

Calculator Page (/calculator): Render a form containing two text/number input fields and a button labeled "Sum".

Result Route (/calculate-result): Direct the user to this page upon clicking "Sum" to display the calculated total.*/