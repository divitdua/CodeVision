// Navigate to create room page
function goToCreate() {
  window.location.href = "./Exam/frontend/create.html";
}

// Navigate to join room page
function goToJoin() {
  window.location.href = "./Exam/frontend/join.html";
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("create_room")?.addEventListener("click", goToCreate);
  document.getElementById("join_room")?.addEventListener("click", goToJoin);

  if (typeof io !== "undefined") {
    const token = localStorage.getItem("authToken");
    const indexSocket = io(SOCKET_URL, { query: { token } });
    indexSocket.on("connect", () => {
      console.log("Connected to Socket.IO server with ID:", indexSocket.id);
    });
  }
});
