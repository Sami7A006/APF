import express from 'express';
import { chatWithAI, analyzeIngredient, generateDietPlan, getChatHistory } from '../controllers/aiController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.post('/chat', chatWithAI);
router.post('/analyze-ingredient', analyzeIngredient);
router.post('/generate-diet-plan', generateDietPlan);
router.get('/chat-history', getChatHistory);

export default router;

