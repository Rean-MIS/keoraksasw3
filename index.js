const express= require("express");
const app=express();
const PORT=4000;
const http= require("http");
const {Server}= require("socket.io");
const server = http.createServer(app);
const io = new Server(server);
const path=require("path");
app.use(express.static("public"));
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","index.html"));
});

io.on("connection",(socket)=>{
    console.log("A user connected: ", socket.id);
    socket.on("chatMessage",(message)=>{
        console.log("User message",message);
        io.emit("chatMessage",message);
    });
    socket.on("disconnect",()=>{
        console.log("A user disconnect chat",socket.id);
    });
});

module.exports= server;