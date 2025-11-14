import express from 'express';
import { getChatHistory, sendMessage } from '../controllers/chatController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.get('/:bookingId', getChatHistory);
router.post('/send', sendMessage);

export default router;

