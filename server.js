const express = require("express")
const mysql = require("mysql2")
const path = require("path")
const app = express()
const port = 3000
// app.use(express.json())
app.use(express.static(path.join(__dirname, "public")))//this connect all files in the path like combining html css and js if it not present only given file will execute line 16
app.get("/", (req, res) => {
    res.send("hello bro welcome upsad")
})
app.get("/index", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"))
})
//db
const dbconfig = {
    host: "localhost",
    user: "root",
    password: "1289",
    database: "sru_db"
}
const pool=mysql.createPool(dbconfig);
pool.getConnection((err,connection)=>{
  if (err){
    console.error("Error connecting to the database",err.stack);
    return;
  }
  console.log(
    "Succesfully connected to the database:",
    connection.threadId
  );
  connection.release();
});
//get call 
// app.get("/api/students",(req,res)=>{
//     pool.query("select * from student limit 10",(err,result)=>{
//     if (err){
//     console.log("error",error.stack)
//     return res.status(500).json({message:"failed to fetch data",details:error.message})
//  }
//  return res.json(result)
// })
// })
app.get("/api/students",(req,res)=>{
    pool.query("select * from student limit 10;",(err,result)=>{
      if(err){
          console.log("Unable to fetch data from the database");
          return res.status(500).json({
            error: "failed to fetch data from database",
            details: error.message,
          })
      }
      return res.json(result);
    });
});
app.listen(port,()=>{
    console.log(`Server running at ${port}`)
})