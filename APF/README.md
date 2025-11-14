# NutriNexus - Complete Nutrition Platform

A full-stack nutrition platform connecting users with certified dietitians, featuring AI-powered nutrition assistance, real-time consultations, and comprehensive health tracking.

## 🚀 Features

### Core Features
- **1:1 Real-Time Dietitian Connect System**
  - Browse and book consultations with certified dietitians
  - Real-time chat using Socket.io
  - Video calls using WebRTC
  - Calendar-based booking system
  - Chat and call history

- **AI Nutrition Assistant**
  - ChatGPT-powered nutrition advice
  - Ingredient analysis
  - Personalized diet plan generation
  - Daily meal suggestions
  - Chat history storage

- **User Health Profile**
  - Age, weight, height, goals tracking
  - Allergies and dietary preferences
  - Weekly progress tracking
  - Calorie requirement calculator
  - AI-generated recommendations

- **Product Ingredient Scanner**
  - Image upload for product labels
  - OCR text extraction
  - AI-powered harmful ingredient detection
  - Safety rating system

- **Meal Planner & Grocery List**
  - Auto-generate meal plans
  - Dietitian-approved plans
  - Convert meals to grocery lists
  - Save and manage plans

- **Comprehensive Dashboards**
  - User dashboard with progress charts
  - Dietitian dashboard for managing consultations
  - Saved foods and diet plans
  - Chat/call logs

## 🛠️ Tech Stack

### Frontend
- React 18
- Tailwind CSS
- Framer Motion (animations)
- React Router
- Zustand (state management)
- Socket.io Client
- Recharts (charts)
- Vite (build tool)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- Socket.io (real-time)
- WebRTC (video calls)
- JWT Authentication
- OpenAI API (ChatGPT)
- Tesseract.js (OCR)

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud)
- OpenAI API key (for AI features)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nutrinexus
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret-key
OPENAI_API_KEY=your-openai-api-key
FRONTEND_URL=http://localhost:3000
```

5. Start the server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm run dev
```

## 🚢 Deployment

### Backend Deployment (Render/Railway)

1. Push your code to GitHub
2. Connect your repository to Render/Railway
3. Set environment variables in the platform
4. Deploy

### Frontend Deployment (Netlify/Vercel)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `dist` folder to Netlify or Vercel
3. Set environment variables in the platform

## 📁 Project Structure

```
nutrinexus/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── socket/
│   ├── utils/
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   ├── utils/
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## 🔐 Authentication

The app uses JWT tokens with refresh tokens for secure authentication. Tokens are stored in localStorage and automatically included in API requests.

## 🎨 UI/UX Features

- Modern SaaS-style design
- Rounded cards (rounded-2xl)
- Soft shadows and gradients
- Smooth animations with Framer Motion
- Fully responsive mobile-first design
- Loading states and skeleton screens
- Error handling and user feedback

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Get current user

### Dietitians
- `GET /api/dietitian` - Get all dietitians
- `GET /api/dietitian/:id` - Get dietitian details
- `GET /api/dietitian/:id/available-slots` - Get available slots

### Bookings
- `POST /api/booking` - Create booking
- `GET /api/booking/my-bookings` - Get user bookings

### Chat
- `GET /api/chat/:bookingId` - Get chat history
- `POST /api/chat/send` - Send message

### AI
- `POST /api/ai/chat` - Chat with AI
- `POST /api/ai/analyze-ingredient` - Analyze ingredient
- `POST /api/ai/generate-diet-plan` - Generate diet plan

### Scanner
- `POST /api/scanner/scan` - Scan product image

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- OpenAI for ChatGPT API
- Socket.io for real-time communication
- WebRTC for video calls
- All open-source contributors

