import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { FaUserMd, FaRobot, FaSearch, FaCalendar, FaChartLine } from 'react-icons/fa';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get('/user/dashboard');
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const progressData = dashboardData?.progress?.map((p, index) => ({
    date: new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    weight: p.weight
  })) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's your health overview.</p>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Link to="/dietitians" className="card hover:scale-105 transition-transform">
          <FaUserMd className="text-3xl text-primary-600 mb-3" />
          <h3 className="font-semibold mb-1">Find Dietitians</h3>
          <p className="text-sm text-gray-600">Book a consultation</p>
        </Link>
        <Link to="/ai-assistant" className="card hover:scale-105 transition-transform">
          <FaRobot className="text-3xl text-primary-600 mb-3" />
          <h3 className="font-semibold mb-1">AI Assistant</h3>
          <p className="text-sm text-gray-600">Get nutrition advice</p>
        </Link>
        <Link to="/scanner" className="card hover:scale-105 transition-transform">
          <FaSearch className="text-3xl text-primary-600 mb-3" />
          <h3 className="font-semibold mb-1">Scan Ingredients</h3>
          <p className="text-sm text-gray-600">Check product safety</p>
        </Link>
        <Link to="/health-profile" className="card hover:scale-105 transition-transform">
          <FaChartLine className="text-3xl text-primary-600 mb-3" />
          <h3 className="font-semibold mb-1">Health Profile</h3>
          <p className="text-sm text-gray-600">Update your info</p>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Progress Chart */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">Weight Progress</h2>
          {progressData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="weight" stroke="#22c55e" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-gray-500 text-center py-12">No progress data yet. Start tracking your progress!</p>
          )}
        </div>

        {/* Health Profile Summary */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">Health Profile</h2>
          {dashboardData?.user?.healthProfile ? (
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Age:</span>
                <span className="font-semibold">{dashboardData.user.healthProfile.age || 'Not set'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Weight:</span>
                <span className="font-semibold">{dashboardData.user.healthProfile.weight || 'Not set'} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Height:</span>
                <span className="font-semibold">{dashboardData.user.healthProfile.height || 'Not set'} cm</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Goal:</span>
                <span className="font-semibold capitalize">{dashboardData.user.healthProfile.goal?.replace('_', ' ') || 'Not set'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Daily Calories:</span>
                <span className="font-semibold">{dashboardData.user.healthProfile.calorieRequirement || 'Not calculated'}</span>
              </div>
              <Link to="/health-profile" className="btn-primary w-full mt-4 text-center">
                Update Profile
              </Link>
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">Complete your health profile to get personalized recommendations</p>
              <Link to="/health-profile" className="btn-primary">
                Set Up Profile
              </Link>
            </div>
          )}
        </div>

        {/* Recent Bookings */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">Recent Bookings</h2>
          {dashboardData?.bookings?.length > 0 ? (
            <div className="space-y-3">
              {dashboardData.bookings.slice(0, 5).map((booking) => (
                <div key={booking._id} className="border-b pb-3 last:border-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">{booking.dietitian?.name}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(booking.date).toLocaleDateString()} at {booking.timeSlot?.start}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                  {booking.status === 'confirmed' && (
                    <div className="mt-2 flex gap-2">
                      <Link
                        to={`/chat/${booking._id}`}
                        className="text-sm text-primary-600 hover:text-primary-700"
                      >
                        Chat
                      </Link>
                      <Link
                        to={`/video/${booking._id}`}
                        className="text-sm text-primary-600 hover:text-primary-700"
                      >
                        Video Call
                      </Link>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No bookings yet. Book your first consultation!</p>
          )}
        </div>

        {/* Saved Foods */}
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">Saved Foods</h2>
          {dashboardData?.savedFoods?.length > 0 ? (
            <div className="space-y-2">
              {dashboardData.savedFoods.slice(0, 5).map((food, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b last:border-0">
                  <span className="font-medium">{food.name}</span>
                  <span className="text-sm text-gray-600">{food.calories} cal</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No saved foods yet</p>
          )}
        </div>
      </div>
    </div>
  );
}

