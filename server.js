import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors({ origin: true }));

// serve static UI (opsional, kalau folder public ada)
app.use(express.static('public'));

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: true, methods: ["GET", "POST"] }
});

const PORT = process.env.PORT || 3000;

// —— Matchmaking State ——
let waitingUser = null;            // socket yg lagi nunggu
const partners = new Map();        // pasangan aktif id->id

function pair(a, b) {
  partners.set(a, b);
  partners.set(b, a);
}

function unpair(id) {
  const p = partners.get(id);
  if (p) {
    partners.delete(id);
    partners.delete(p);
    return p;
  }
  return null;
}

function getPartner(id) {
  return partners.get(id);
}

// —— Signaling —— 
io.on("connection", (socket) => {
  console.log("🔌 User connected:", socket.id);

  socket.on("find-partner", () => {
  if (waitingUser && waitingUser.id !== socket.id) {   // <── tambah syarat
    const partner = waitingUser;
    waitingUser = null;

    pair(socket.id, partner.id);

    socket.emit("partner-found", { partnerId: partner.id, role: "caller" });
    partner.emit("partner-found", { partnerId: socket.id, role: "callee" });
  } else {
    waitingUser = socket;
    socket.emit("queueing");
  }
  socket.on("avatar-update", (state) => {
  const pid = getPartner(socket.id);
  if (pid) io.to(pid).emit("partner-avatar", state);
});

});


  socket.on("signal", (payload) => {
    io.to(payload.to).emit("signal", payload.data);
  });

 socket.on("end-call", () => {
  if (waitingUser && waitingUser.id === socket.id) {
    waitingUser = null;
  }
  socket.on("cancel-find", () => {
  if (waitingUser && waitingUser.id === socket.id) {
    console.log("🚪 User keluar dari antrian:", socket.id);
    waitingUser = null;
    socket.emit("queue-cancelled");
  }
});

  const partnerId = unpair(socket.id);
  if (partnerId) {
    io.to(partnerId).emit("partner-left");
  }
});


  socket.on("disconnect", () => {
    console.log("❌ User disconnected:", socket.id);

    // kalau dia lagi nunggu, kosongkan slot
    if (waitingUser && waitingUser.id === socket.id) {
      waitingUser = null;
    }

    const partnerId = unpair(socket.id);
    if (partnerId) {
      io.to(partnerId).emit("partner-left");
    }
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Signaling server listening on http://localhost:${PORT}`);
});
