console.log("node js course");
const fs=require('fs');
fs.writeFile("output.txt","writing file",(err)=>{
  if(err)
    console.log("error occur ")
  else{
    console.log("file written successfully")
  }

})
/*require() Node.js mein aik function hai jo doosri files ya modules ka code apni file mein use karne ke liye load karta hai.
Simple words mein: agar kisi doosri file mein code likha hua hai aur tum usay apni file mein use karna chahti ho, toh CommonJS system mein require() use kar sakti ho.*/