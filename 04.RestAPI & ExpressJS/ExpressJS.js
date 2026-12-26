// ExpressJS --> It's a framework in NodeJS..

import express from "express"

const server = express();


server.get("/",(req,res)=>{
    // res.end("Hello,this is expressJS server.")
    res.send("Hello,this is expressJS server.")
})

server.get("/users",(req,res)=>{
    res.json({name:"Satyam",age:24})
})





server.listen(8000, () => {
    console.log("Server is running on port",8000)
})

