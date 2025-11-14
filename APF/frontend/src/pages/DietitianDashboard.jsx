import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { FaCalendar, FaUser, FaClock } from 'react-icons/fa';

export default function DietitianDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await api.get('/dietitian/dashboard/me');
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">Dietitian Dashboard</h1>
        <p className="text-gray-600">Manage your consultations and clients</p>
      </motion.div>

      {dashboardData?.dietitian && (
        <div className="card mb-8">
          <h2 className="text-2xl font-bold mb-4">Your Profile</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600">Name</p>
              <p className="font-semibold text-lg">{dashboardData.dietitian.name}</p>
            </div>
            <div>
              <p className="text-gray-600">Rating</p>
              <p className="font-semibold text-lg">
                {dashboardData.dietitian.rating.toFixed(1)} ⭐ ({dashboardData.dietitian.totalReviews} reviews)
              </p>
            </div>
            {dashboardData.dietitian.qualifications && (
              <div>
                <p className="text-gray-600">Qualifications</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {dashboardData.dietitian.qualifications.map((qual, index) => (
                    <span key={index} className="bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-sm">
                      {qual}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Bookings */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <FaCalendar className="text-primary-600" />
            <h2 className="text-2xl font-bold">Upcoming Bookings</h2>
          </div>
          {dashboardData?.upcomingBookings?.length > 0 ? (
            <div className="space-y-4">
              {dashboardData.upcomingBookings.map((booking) => (
                <div key={booking._id} className="border rounded-xl p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-semibold">{booking.user?.name}</p>
                      <p className="text-sm text-gray-600">{booking.user?.email}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <FaClock />
                      {new Date(booking.date).toLocaleDateString()} at {booking.timeSlot?.start}
                    </div>
                  </div>
                  {booking.goals && booking.goals.length > 0 && (
                    <div className="mt-2">
                      <p className="text-sm font-semibold">Goals:</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {booking.goals.map((goal, index) => (
                          <span key={index} className="bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-xs">
                            {goal}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {booking.status === 'confirmed' && (
                    <div className="mt-3 flex gap-2">
                      <a
                        href={`/chat/${booking._id}`}
                        className="text-sm text-primary-600 hover:text-primary-700"
                      >
                        Chat
                      </a>
                      <a
                        href={`/video/${booking._id}`}
                        className="text-sm text-primary-600 hover:text-primary-700"
                      >
                        Video Call
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No upcoming bookings</p>
          )}
        </div>

        {/* Recent Bookings */}
        <div className="card">
          <div className="flex items-center gap-2 mb-4">
            <FaUser className="text-primary-600" />
            <h2 className="text-2xl font-bold">Recent Bookings</h2>
          </div>
          {dashboardData?.recentBookings?.length > 0 ? (
            <div className="space-y-3">
              {dashboardData.recentBookings.map((booking) => (
                <div key={booking._id} className="border-b pb-3 last:border-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">{booking.user?.name}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(booking.date).toLocaleDateString()} at {booking.timeSlot?.start}
                      </p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      booking.status === 'completed' ? 'bg-green-100 text-green-800' :
                      booking.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center py-8">No recent bookings</p>
          )}
        </div>
      </div>
    </div>
  );
}

