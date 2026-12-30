const express = require("express")
const app = express();
const PORT = 8000;
const http= require("http");
const {Server}= require("socket.io")
const server = http.createServer(app);
const io = new Server(server)
io.on("connection", (socket)=>{
    console.log("A user connect ", socket.id)
    socket.on("chatMessage", (message)=>{
        console.log("User message", message);
        io.emit("chatMessage");
    })
    socket.on("disconnect", ()=>{
        console.log("A user disconnect chat", socket.id)
    })
})

app.use(express.static("PUBLIC"));

server.listen(PORT,()=>{
    console.log(`Server is running with: http://localhost:${PORT}`)
})