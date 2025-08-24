const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io=require("socket.io")(http);
app.use(express.static(__dirname));

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("chatMessage", (msg) => {
    console.log("Message:", msg);
    io.emit("chatMessage", msg); // broadcast to all clients
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

app.get("/", (req, res) => {
  res.send("Server is running...");
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});