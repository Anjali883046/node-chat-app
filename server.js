const express = require("express");
const http = require("http");
const socketIo = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");

const Message = require("./models/Message");

const app = express();
const server = http.createServer(app);

const io = socketIo(server);

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

mongoose.connect("mongodb://127.0.0.1:27017/chatdb")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/messages", async (req, res) => {
  const messages = await Message.find();
  res.json(messages);
});

io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("chat message", async (data) => {

    const newMessage = new Message({
      username: data.username,
      message: data.message
    });

    await newMessage.save();

    io.emit("chat message", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});

module.exports = app;