import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: process.env.PORT || 10000 });

wss.on("connection", ws => {
    ws.on("message", message => {
        // Broadcast to all clients
        wss.clients.forEach(client => {
            if (client.readyState === 1) {
                client.send(message.toString());
            }
        });
    });
});