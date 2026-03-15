const express = require('express')
const mysql = require('mysql2')
//create server
const app =  express()
app.listen(2026)  
//Database
const con = mysql.createConnection({host : "localhost", database: "nasa2" , user : "root"})
con.connect((err)=>{
    if(err)
        console.log(err)
    else
        console.log("db connected")
})
////////////////Allow Acess (CORS) //////////
app.use((req,res,next)=>{
  res.setHeader('Access-control-Allow-Origin', '*');
  res.setHeader('Access-control-Allow-Methods', '*');
  res.setHeader('Access-control-Allow-Headers', '*');
  next();
})  
///////////////Encoding//////////
app.use(express.urlencoded({extended:false}))
app.use(express.json())

/////////////////////POST//////////////////
app.post("/save",(req,res)=>{

    let saveQuery = 'INSERT INTO reporters SET ?'
    con.query(saveQuery,req.body,(err,data)=>{
        console.log(err)
    })
})
/////////////////update(put)//////////////
app.put("/update",(req,res)=>{

      let updateQuery = 'UPDATE reporters SET ? WHERE reporterName=? '
      con.query(updateQuery,[req.body,req.body.reporterName],(err,data)=>{
        console.log(err)
      })
})
//////////////delete////////////////
app.delete("/delet",(req,res)=>{

      let deleteQuery = 'DELETE FROM reporters WHERE reporterName=? '
      con.query(deleteQuery,[req.body.reporterName],(err,data)=>{
        console.log(err)
      })
})
////////////////get from db////////////////
app.get("/get", (req,res)=>{

     let  getQurey = 'SELECT * FROM reporters WHERE reporterName=? '
     con.query(getQurey,[req.query.reporterName],(err,data)=>{
       if (err){
        console.log(err)
        res.status(500).send(data)
       }
       else{
        res.json(data)
       }
      })
})
