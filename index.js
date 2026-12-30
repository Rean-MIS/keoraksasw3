const express = require("express");
const app = express();

const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const server = http.createServer(app);
const io = new Server(server);

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Homepage route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Socket.IO connection
io.on("connection", (socket) => {

    console.log("A user connected:", socket.id);

    socket.on("chatMessage", (message) => {

        console.log("User message:", message);

        // Broadcast message to all users
        io.emit("chatMessage", message);

    });

    socket.on("disconnect", () => {

        console.log("A user disconnected:", socket.id);

    });

});

// Export server
module.exports = server;
