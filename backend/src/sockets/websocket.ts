import { Server } from "socket.io";
import http from "http";

export let io: Server;

export const setupWebsocket = (server: http.Server) => {
  io = new Server(server, {
    cors: { origin: "*" },
  });

  io.on("connection", (socket) => {
    socket.on("join_project", (projectId) => {
      socket.join(projectId);
    });
  });
};
