// const express= require("express")
// const mysql= require("mysql2")
// const path=require("path")
// const app =express()
// const port= 3000
// app.use(express.json())
// app.use(express.static(path.join(__dirname,"public")))
// // const dbconfig={
// //     host
// // }
// app.get("/",(req,res)=>{
//     res.send("hello")
// })
// app.listen(3000,()=>{
//     console.log('Abhinav ${port}')
// })
// app.get("/abi",(req,res)=>{
//     res.send("Abhi")
// })
const express = require("express");

// First app on port 3000
const app1 = express();
app1.get("/", (req, res) => {
    console.log("reached get call : '/' : ") // prints in the terminal 
    res.json({name:"abhi"});
});
app1.listen(3000, () => {
    console.log(`Server running on port 3000`);
});

// Second app on port 3009
const app2 = express();
app2.get("/abi", (req, res) => {
    res.send("Abhi");
});
app2.listen(3009, () => {
    console.log(`Server running on port 3009`);
});
   
// app.get("/file",(req,res)=>{
//     res.sendFile(path.join(__dirname,"public","index.html")) //by this it add after the current directory Z:\sru_server\---
// })
// app.get("/file",(req,res)=>{
//     res.sendFile("C:\\Training\\Day-5\\calculator.html") // by this it gets direct file from system
// })





// const express= require("express")
// const mysql= require("mysql2")
// const path=require("path")
// const app =express()
// const port= 3000
// // app.use(express.json())
// // app.use(express.static(path.join(__dirname,"public")))
// // const dbconfig={
// //     host
// // }
// app.get("/abi",(req,res)=>{
//     res.send("Abhi")
// })
// app.get("/",(req,res)=>{
//     res.send("hello bro welcome upsad")
// })
// app.listen(3000,()=>{
//     console.log(`Abhinav ${port}`)
// })