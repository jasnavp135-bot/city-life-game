const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);
app.get('/', (req, res) => res.sendFile(__dirname + '/index.html'));

io.on('connection', socket => {
  let room, name;
  socket.on('join', d => {
    if (room || !d) return;
    room = String(d.room).slice(0, 20);
    name = String(d.name).slice(0, 14);
    socket.join(room);
  });
  socket.on('state', m => {
    if (!room || !m || ![m.x, m.y, m.z, m.a].every(Number.isFinite)) return;
    socket.volatile.to(room).emit('state', { id: socket.id, name, x: m.x, y: m.y, z: m.z, a: m.a, car: !!m.car, c: m.c | 0 });
  });
  socket.on('disconnect', () => room && io.to(room).emit('left', socket.id));
});

http.listen(process.env.PORT || 3000, () => console.log('Game running on port ' + (process.env.PORT || 3000)));
