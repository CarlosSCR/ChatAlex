const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Servir carpeta public
app.use(express.static('public'));

io.on('connection', (socket) => {
  console.log('Nueva conexión:', socket.id);

  // Cuando un usuario "se une" con su nombre
  socket.on('join', (username) => {
    socket.data.username = username || 'Anon';
    // Notificar al propio y al resto
    socket.emit('system message', `Bienvenido, ${socket.data.username}`);
    socket.broadcast.emit('system message', `${socket.data.username} se unió al chat.`);
    console.log(`${socket.id} -> ${socket.data.username} se unió`);
  });

  // Cuando recibe un mensaje del cliente
  socket.on('chat message', (msg) => {
    const username = socket.data.username || 'Anon';
    const payload = {
      user: username,
      text: msg,
      time: new Date().toLocaleTimeString()
    };
    // Emitir a todos
    io.emit('chat message', payload);
  });

  socket.on('disconnect', (reason) => {
    const username = socket.data.username;
    if (username) {
      socket.broadcast.emit('system message', `${username} salió.`);
      console.log(`${socket.id} (${username}) se desconectó`);
    } else {
      console.log(`${socket.id} se desconectó`);
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
