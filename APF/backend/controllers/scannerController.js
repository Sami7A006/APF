import Tesseract from 'tesseract.js';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export const scanIngredients = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image provided' });
    }
    
    // Convert image buffer to base64 or use file path
    const imageBuffer = req.file.buffer;
    
    // Use Tesseract.js for OCR
    const { data: { text } } = await Tesseract.recognize(imageBuffer, 'eng', {
      logger: m => console.log(m)
    });
    
    // Extract ingredients from OCR text
    const ingredientsText = text || '';
    
    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ message: 'OpenAI API key not configured' });
    }
    
    // Analyze ingredients using AI
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a nutrition expert. Analyze ingredient lists from product labels. Identify harmful substances, allergens, and additives. Provide a safety rating from 1-10 (10 being safest) and detailed analysis.'
        },
        {
          role: 'user',
          content: `Analyze these ingredients extracted from a product label:\n\n${ingredientsText}\n\nProvide: 1) Safety rating (1-10), 2) List of harmful ingredients (if any), 3) Allergens, 4) Overall assessment.`
        }
      ],
      max_tokens: 500
    });
    
    const analysis = completion.choices[0].message.content;
    
    // Extract safety rating
    const ratingMatch = analysis.match(/rating[:\s]*(\d+)/i) || analysis.match(/(\d+)\s*\/\s*10/i);
    const safetyRating = ratingMatch ? parseInt(ratingMatch[1]) : 5;
    
    // Extract harmful ingredients
    const harmfulMatch = analysis.match(/harmful[^:]*:?\s*([^\n]+)/i);
    const harmfulIngredients = harmfulMatch ? harmfulMatch[1].split(',').map(s => s.trim()) : [];
    
    res.json({
      extractedText: ingredientsText,
      analysis,
      safetyRating: Math.min(10, Math.max(1, safetyRating)),
      harmfulIngredients,
      rawText: text
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

