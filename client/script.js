const socket = io("http://localhost:3000");

function sendMessage() {
  const messageInput = document.getElementById("message");
  const message = messageInput.value;

  if (message.trim() === "") return;

  socket.emit("send_message", message);
  messageInput.value = "";
}

// Receive message
socket.on("receive_message", (data) => {
  const chatBox = document.getElementById("chat-box");

  const msg = document.createElement("div");
  msg.classList.add("message");
  msg.innerText = data;

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
});