const socket = io();

const messages = document.getElementById("messages");

async function loadHistory() {

  const response = await fetch("/messages");

  const data = await response.json();

  data.forEach(msg => {
    addMessage(msg);
  });
}

function addMessage(msg) {

  const li = document.createElement("li");

  li.textContent =
    `${msg.username}: ${msg.message}`;

  messages.appendChild(li);
}

function sendMessage() {

  const username =
    document.getElementById("username").value;

  const message =
    document.getElementById("message").value;

  socket.emit("chat message", {
    username,
    message
  });

  document.getElementById("message").value = "";
}

socket.on("chat message", (data) => {
  addMessage(data);
});

loadHistory();