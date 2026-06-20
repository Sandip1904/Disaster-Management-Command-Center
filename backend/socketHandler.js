module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });

    // Example: receive team location updates
    socket.on('team:location', (data) => {
      io.emit('teams:update', data);
    });
  });

  // Make io available to routes
  return io;
};