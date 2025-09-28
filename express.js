const http = require("http")
const express = require("express")
const app = express()
app.use((req,res,next) =>{
    console.log("this is first middleware")
    next()
})
app.use((req,res,next)=>{
    console.log("this is seecond")
    res.send("<h1> Hello this is express </h1>")
})
const server = http.createServer(app)
server.listen(2000)

