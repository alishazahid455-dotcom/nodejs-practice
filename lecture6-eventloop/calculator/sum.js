const sumRequestHandler=(req,res)=>{
console.log("1. in sum request handler",req.url)
const body=[]
let result;
req.on('data',chunk=>{            //async
body.push(chunk)
console.log("2.chunk came")
})
req.on('end',()=>{
  console.log('3.event end came')
  const bodyStr=Buffer.concat(body).toString();
  const params=new URLSearchParams(bodyStr)
  const bodyObj=Object.fromEntries(params)
  result =Number(bodyObj.first)+Number(bodyObj.second)
  console.log(result)
})
console.log("4.sending response")
res.setHeader('content-type','text/html')
    res.write(`
    <html>
  <head><title>practice set</title></head>
  <body>
  <h1>your sum is ${result}</h1>
</body>
</html>
`);
return res.end()

}
module.exports=sumRequestHandler;