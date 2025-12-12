import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { Server } from "socket.io";
import http from "http";

import connectDB from "./config/db.mjs";
import authRoutes from "./routes/authRoutes.mjs";
import rideRoutes from "./routes/rideRoutes.mjs";
import foodRoutes from "./routes/foodRoutes.mjs";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/rides", rideRoutes);
app.use("/api/food", foodRoutes);

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join_room", (room) => socket.join(room));
  socket.on("send_message", (data) => io.to(data.room).emit("receive_message", data));
  socket.on("disconnect", () => console.log("User disconnected"));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on ${PORT}`));
