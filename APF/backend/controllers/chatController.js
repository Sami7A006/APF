import Chat from '../models/Chat.js';
import Booking from '../models/Booking.js';

export const getChatHistory = async (req, res) => {
  try {
    const { bookingId } = req.params;
    
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    // Check authorization
    if (booking.user.toString() !== req.user._id.toString() && 
        booking.dietitian.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    
    const messages = await Chat.find({ booking: bookingId })
      .populate('sender', 'name')
      .populate('receiver', 'name')
      .sort({ createdAt: 1 });
    
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const sendMessage = async (req, res) => {
  try {
    const { bookingId, message, type, imageUrl } = req.body;
    
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    
    // Determine receiver
    const receiverId = booking.user.toString() === req.user._id.toString() 
      ? booking.dietitian 
      : booking.user;
    
    const chatMessage = await Chat.create({
      booking: bookingId,
      sender: req.user._id,
      receiver: receiverId,
      message,
      type: type || 'text',
      imageUrl
    });
    
    await chatMessage.populate('sender', 'name');
    await chatMessage.populate('receiver', 'name');
    
    res.status(201).json({ message: 'Message sent', chat: chatMessage });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

