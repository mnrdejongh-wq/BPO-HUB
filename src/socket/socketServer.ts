'use strict';

import { Server } from "socket.io";

const socketServer = (httpServer) => {
    const io = new Server(httpServer);

    // Track online users
    const onlineUsers = new Map();

    io.on('connection', (socket) => {
        // When a user connects
        socket.on('register', (username) => {
            onlineUsers.set(socket.id, username);
            io.emit('userStatus', { user: username, status: 'online' });
        });

        // Direct Messaging
        socket.on('directMessage', ({ recipientId, message }) => {
            socket.to(recipientId).emit('directMessage', {
                senderId: socket.id,
                message,
            });
        });

        // Project Chat
        socket.on('projectMessage', (message) => {
            socket.broadcast.emit('projectMessage', {
                senderId: socket.id,
                message,
            });
        });

        // Typing Indicator
        socket.on('typing', (recipientId) => {
            socket.to(recipientId).emit('typing', {
                userId: socket.id,
            });
        });

        // Message Reactions
        socket.on('reactToMessage', ({ messageId, reaction }) => {
            socket.broadcast.emit('reactToMessage', {
                messageId,
                reaction,
                userId: socket.id,
            });
        });

        // When a user disconnects
        socket.on('disconnect', () => {
            const username = onlineUsers.get(socket.id);
            onlineUsers.delete(socket.id);
            io.emit('userStatus', { user: username, status: 'offline' });
        });
    });
    
    return io;
};

export default socketServer;
