import OpenAI from 'openai';
import AIChat from '../models/AIChat.js';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export const chatWithAI = async (req, res) => {
  try {
    const { message, type } = req.body;
    
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ message: 'OpenAI API key not configured' });
    }
    
    // Get or create chat session
    let aiChat = await AIChat.findOne({ 
      user: req.user._id,
      type: type || 'general'
    });
    
    if (!aiChat) {
      aiChat = await AIChat.create({
        user: req.user._id,
        messages: [],
        type: type || 'general'
      });
    }
    
    // Add user message
    aiChat.messages.push({
      role: 'user',
      content: message
    });
    
    // Build system prompt based on type
    let systemPrompt = 'You are a helpful nutrition assistant. Provide accurate, evidence-based nutrition advice.';
    
    if (type === 'ingredient_analysis') {
      systemPrompt = 'You are a nutrition expert specializing in ingredient analysis. Analyze ingredients and identify any harmful substances, allergens, or concerning additives. Provide safety ratings and recommendations.';
    } else if (type === 'diet_plan') {
      const healthProfile = req.user.healthProfile || {};
      systemPrompt = `You are a professional dietitian. Create personalized diet plans. User profile: Age: ${healthProfile.age || 'N/A'}, Weight: ${healthProfile.weight || 'N/A'}kg, Height: ${healthProfile.height || 'N/A'}cm, Goal: ${healthProfile.goal || 'N/A'}, Allergies: ${healthProfile.allergies?.join(', ') || 'None'}, Dietary preferences: ${healthProfile.dietaryPreferences?.join(', ') || 'None'}.`;
    } else if (type === 'meal_suggestion') {
      systemPrompt = 'You are a nutrition expert. Provide daily meal suggestions based on user preferences and health goals. Include calorie counts and nutritional information.';
    }
    
    // Get AI response
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        ...aiChat.messages.map(msg => ({ role: msg.role, content: msg.content }))
      ],
      max_tokens: 500
    });
    
    const aiResponse = completion.choices[0].message.content;
    
    // Add AI response
    aiChat.messages.push({
      role: 'assistant',
      content: aiResponse
    });
    
    await aiChat.save();
    
    res.json({ 
      response: aiResponse,
      chatHistory: aiChat.messages
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const analyzeIngredient = async (req, res) => {
  try {
    const { ingredient } = req.body;
    
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ message: 'OpenAI API key not configured' });
    }
    
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a nutrition expert specializing in ingredient analysis. Analyze ingredients and identify any harmful substances, allergens, or concerning additives. Provide a safety rating (1-10) and detailed explanation.'
        },
        {
          role: 'user',
          content: `Analyze these ingredients and provide safety information: ${ingredient}`
        }
      ],
      max_tokens: 300
    });
    
    const analysis = completion.choices[0].message.content;
    
    // Extract safety rating (simple regex)
    const ratingMatch = analysis.match(/rating[:\s]*(\d+)/i);
    const safetyRating = ratingMatch ? parseInt(ratingMatch[1]) : 5;
    
    res.json({
      ingredient,
      analysis,
      safetyRating: Math.min(10, Math.max(1, safetyRating))
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const generateDietPlan = async (req, res) => {
  try {
    const { preferences, duration } = req.body;
    const healthProfile = req.user.healthProfile || {};
    
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ message: 'OpenAI API key not configured' });
    }
    
    const prompt = `Create a ${duration || 7}-day personalized diet plan for:
- Age: ${healthProfile.age || 'N/A'}
- Weight: ${healthProfile.weight || 'N/A'}kg
- Height: ${healthProfile.height || 'N/A'}cm
- Goal: ${healthProfile.goal || 'general health'}
- Allergies: ${healthProfile.allergies?.join(', ') || 'None'}
- Dietary preferences: ${healthProfile.dietaryPreferences?.join(', ') || 'None'}
- Daily calorie target: ${healthProfile.calorieRequirement || 'N/A'} calories
- Additional preferences: ${preferences || 'None'}

Provide a detailed meal plan with breakfast, lunch, dinner, and snacks for each day. Include calorie counts and macronutrient breakdown.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a professional dietitian. Create detailed, personalized diet plans with specific foods, portions, and nutritional information.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 2000
    });
    
    const dietPlan = completion.choices[0].message.content;
    
    res.json({ dietPlan });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getChatHistory = async (req, res) => {
  try {
    const { type } = req.query;
    
    const aiChat = await AIChat.findOne({
      user: req.user._id,
      type: type || 'general'
    });
    
    res.json({ messages: aiChat?.messages || [] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

