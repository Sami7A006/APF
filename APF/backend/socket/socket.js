import Chat from '../models/Chat.js';
import Booking from '../models/Booking.js';
import CallSession from '../models/CallSession.js';

export const initializeSocket = (io) => {
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    // Join booking room
    socket.on('join-booking', async (bookingId) => {
      socket.join(bookingId);
      console.log(`Socket ${socket.id} joined booking ${bookingId}`);
    });

    // Handle chat messages
    socket.on('send-message', async (data) => {
      try {
        const { bookingId, senderId, receiverId, message, type, imageUrl } = data;
        
        const chatMessage = await Chat.create({
          booking: bookingId,
          sender: senderId,
          receiver: receiverId,
          message,
          type: type || 'text',
          imageUrl
        });
        
        await chatMessage.populate('sender', 'name');
        await chatMessage.populate('receiver', 'name');
        
        // Emit to all clients in the booking room
        io.to(bookingId).emit('receive-message', chatMessage);
      } catch (error) {
        socket.emit('error', { message: error.message });
      }
    });

    // WebRTC signaling
    socket.on('offer', (data) => {
      socket.to(data.bookingId).emit('offer', data);
    });

    socket.on('answer', (data) => {
      socket.to(data.bookingId).emit('answer', data);
    });

    socket.on('ice-candidate', (data) => {
      socket.to(data.bookingId).emit('ice-candidate', data);
    });

    // Call management
    socket.on('start-call', async (data) => {
      try {
        const { bookingId, userId, dietitianId } = data;
        
        const callSession = await CallSession.create({
          booking: bookingId,
          user: userId,
          dietitian: dietitianId,
          startTime: new Date(),
          status: 'ongoing'
        });
        
        io.to(bookingId).emit('call-started', callSession);
      } catch (error) {
        socket.emit('error', { message: error.message });
      }
    });

    socket.on('end-call', async (data) => {
      try {
        const { callSessionId } = data;
        
        const callSession = await CallSession.findById(callSessionId);
        if (callSession) {
          callSession.endTime = new Date();
          callSession.status = 'ended';
          callSession.duration = Math.floor((callSession.endTime - callSession.startTime) / 1000);
          await callSession.save();
        }
        
        io.to(data.bookingId).emit('call-ended', callSession);
      } catch (error) {
        socket.emit('error', { message: error.message });
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

