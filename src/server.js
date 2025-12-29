import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDB from "./db/db.js";
import { getConversation } from "./db/index.js";
import { routes, protectRouteMiddleware } from "./routes/index.js";
import bodyParser from "body-parser";
import admin from "firebase-admin";
import fs from "fs";
import http from "http";
import { Server } from "socket.io"; 
import { listenerCreators } from './event-listeners/index.js';  

const credentials = JSON.parse(
  fs.readFileSync(new URL("./credentials.json", import.meta.url))
);

admin.initializeApp({
  credential: admin.credential.cert(credentials),
});

const app = express();
const PORT = 8080;

app.use(bodyParser.json());

routes.forEach(route => {
  app[route.method](route.path, protectRouteMiddleware, route.handler);
});

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*", 
  },
});

io.use(async (socket, next) => {
  try {
    console.log('Verifying user auth token...');

    const {token}= socket.handshake.auth;
    
    if (!token) {
      return next(new Error('Authentication token missing'));
    }

    const user = await admin.auth().verifyIdToken(token);

    socket.user = {
      uid: user.uid,
      email: user.email,
      name: user.name,
    };

    next();
  } catch (err) {
    return next(new Error('Authentication failed'));
  }
});

io.on('connection', async socket => {
    const { conversationId } = socket.handshake.auth;
    console.log('A new client connected to socket.io!');
    io.emit('userJoined', socket.user);
    const conversation = await getConversation(conversationId)
    socket.emit('heresYourConversation', conversation);

    listenerCreators.forEach(createListener => {
        const listener = createListener(socket, io);
        socket.on(listener.name, listener.handler);
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected');
        io.emit('userLeft', socket.user);
    });
});

connectDB().then(() => {
  server.listen(PORT, () => {
    console.log("Server is listening on port 8080");
  });
});
