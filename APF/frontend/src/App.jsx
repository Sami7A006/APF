import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Dietitians from './pages/Dietitians';
import BookDietitian from './pages/BookDietitian';
import Chat from './pages/Chat';
import VideoCall from './pages/VideoCall';
import AIAssistant from './pages/AIAssistant';
import HealthProfile from './pages/HealthProfile';
import Scanner from './pages/Scanner';
import MealPlanner from './pages/MealPlanner';
import DietitianDashboard from './pages/DietitianDashboard';

function PrivateRoute({ children }) {
  const { user } = useAuthStore();
  return user ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dietitians" element={<Dietitians />} />
            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/book/:dietitianId"
              element={
                <PrivateRoute>
                  <BookDietitian />
                </PrivateRoute>
              }
            />
            <Route
              path="/chat/:bookingId"
              element={
                <PrivateRoute>
                  <Chat />
                </PrivateRoute>
              }
            />
            <Route
              path="/video/:bookingId"
              element={
                <PrivateRoute>
                  <VideoCall />
                </PrivateRoute>
              }
            />
            <Route
              path="/ai-assistant"
              element={
                <PrivateRoute>
                  <AIAssistant />
                </PrivateRoute>
              }
            />
            <Route
              path="/health-profile"
              element={
                <PrivateRoute>
                  <HealthProfile />
                </PrivateRoute>
              }
            />
            <Route
              path="/scanner"
              element={
                <PrivateRoute>
                  <Scanner />
                </PrivateRoute>
              }
            />
            <Route
              path="/meal-planner"
              element={
                <PrivateRoute>
                  <MealPlanner />
                </PrivateRoute>
              }
            />
            <Route
              path="/dietitian/dashboard"
              element={
                <PrivateRoute>
                  <DietitianDashboard />
                </PrivateRoute>
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

