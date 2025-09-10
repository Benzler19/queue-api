
import { Server } from "socket.io";
import http from "http";

const server = http.createServer();

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
});

server.listen(Number(process.env.SOCKET_PORT), () => {
    console.log(`Socket.IO server is running on port ${process.env.SOCKET_PORT}`);
  });

export default io;
