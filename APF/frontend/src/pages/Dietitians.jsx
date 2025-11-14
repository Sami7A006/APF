import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { FaStar, FaGraduationCap, FaClock } from 'react-icons/fa';

export default function Dietitians() {
  const [dietitians, setDietitians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchDietitians();
  }, []);

  const fetchDietitians = async () => {
    try {
      const response = await api.get('/dietitian');
      setDietitians(response.data);
    } catch (error) {
      console.error('Error fetching dietitians:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDietitians = dietitians.filter(dietitian =>
    dietitian.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dietitian.specialization?.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dietitians...</p>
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
        <h1 className="text-4xl font-bold mb-2">Find Your Dietitian</h1>
        <p className="text-gray-600">Connect with certified nutrition experts</p>
      </motion.div>

      {/* Search */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search by name or specialization..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field max-w-md"
        />
      </div>

      {/* Dietitian Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDietitians.map((dietitian) => (
          <motion.div
            key={dietitian._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className="card"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold mb-1">{dietitian.name}</h3>
                <div className="flex items-center gap-2 text-yellow-500">
                  <FaStar />
                  <span className="text-gray-700 font-semibold">
                    {dietitian.rating.toFixed(1)} ({dietitian.totalReviews} reviews)
                  </span>
                </div>
              </div>
            </div>

            {dietitian.qualifications && dietitian.qualifications.length > 0 && (
              <div className="mb-4">
                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <FaGraduationCap />
                  <span className="text-sm font-semibold">Qualifications</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {dietitian.qualifications.map((qual, index) => (
                    <span key={index} className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                      {qual}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {dietitian.specialization && dietitian.specialization.length > 0 && (
              <div className="mb-4">
                <p className="text-sm text-gray-600 mb-2">Specializations:</p>
                <div className="flex flex-wrap gap-2">
                  {dietitian.specialization.map((spec, index) => (
                    <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {dietitian.bio && (
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{dietitian.bio}</p>
            )}

            {dietitian.experience && (
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <FaClock />
                <span className="text-sm">{dietitian.experience} years experience</span>
              </div>
            )}

            <Link
              to={`/book/${dietitian._id}`}
              className="btn-primary w-full text-center"
            >
              Book Consultation
            </Link>
          </motion.div>
        ))}
      </div>

      {filteredDietitians.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No dietitians found</p>
        </div>
      )}
    </div>
  );
}

