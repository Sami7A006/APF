# NutriNexus Quick Start Guide

## 🚀 Quick Setup (5 minutes)

### 1. Clone and Install

```bash
# Backend
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and API keys

# Frontend (in new terminal)
cd frontend
npm install
cp .env.example .env
```

### 2. Start MongoDB

Make sure MongoDB is running locally or use MongoDB Atlas (cloud).

### 3. Run the Application

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

### 4. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📝 Required Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/nutrinexus
JWT_SECRET=your-secret-key-here
JWT_REFRESH_SECRET=your-refresh-secret-here
OPENAI_API_KEY=your-openai-api-key
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## 🎯 First Steps

1. **Register an Account**
   - Go to http://localhost:3000/register
   - Create a user account or dietitian account

2. **Complete Health Profile** (for users)
   - Navigate to Health Profile
   - Fill in your age, weight, height, goals

3. **Explore Features**
   - Browse dietitians
   - Try the AI Assistant
   - Scan product ingredients
   - Generate meal plans

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- For Atlas: Use connection string with credentials

### Socket.io Connection Issues
- Check VITE_SOCKET_URL matches backend URL
- Ensure CORS is configured correctly

### OpenAI API Errors
- Verify OPENAI_API_KEY is set correctly
- Check API key has sufficient credits

## 📚 Next Steps

- Read the full [README.md](./README.md) for detailed documentation
- Check API endpoints in backend/routes
- Customize UI in frontend/src/pages

