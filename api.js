import express from "express"
import fs from "fs"

const app=express();
const PORT = process.env.PORT || 3000;
app.get("/",(req,res)=>{
    res.send("Hello, to view customers go to /customers");
})
app.get("/customers",(req,res)=>{
    fs.readFile("./customers.json",'utf8',(err,data)=>{
        if(err){
            res.status(400).json({error: "something went wrong"})
        }
        res.status(200).json(JSON.parse(data))
    })
})

app.listen(PORT,()=>{
    console.log("Server started");
})
