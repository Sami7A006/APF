import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';
import { FaUserMd, FaRobot, FaSearch, FaChartLine } from 'react-icons/fa';

export default function Home() {
  const { user } = useAuthStore();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Transform Your Health with
              <span className="block text-yellow-300">Expert Nutrition Guidance</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Connect with certified dietitians, get AI-powered nutrition advice, and achieve your health goals with personalized meal plans.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!user ? (
                <>
                  <Link to="/register" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4">
                    Get Started Free
                  </Link>
                  <Link to="/dietitians" className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4">
                    Find Dietitians
                  </Link>
                </>
              ) : (
                <Link to="/dashboard" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4">
                  Go to Dashboard
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4">Why Choose NutriNexus?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need for your nutrition journey in one platform
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <FaUserMd className="text-4xl" />,
                title: 'Expert Dietitians',
                description: 'Connect with certified nutrition experts for personalized consultations via chat or video call.'
              },
              {
                icon: <FaRobot className="text-4xl" />,
                title: 'AI Assistant',
                description: 'Get instant nutrition advice, ingredient analysis, and personalized diet plans powered by AI.'
              },
              {
                icon: <FaSearch className="text-4xl" />,
                title: 'Ingredient Scanner',
                description: 'Scan product labels to detect harmful ingredients and get safety ratings instantly.'
              },
              {
                icon: <FaChartLine className="text-4xl" />,
                title: 'Track Progress',
                description: 'Monitor your health journey with detailed progress tracking and personalized recommendations.'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="card text-center"
              >
                <div className="text-primary-600 mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
            <p className="text-xl mb-8 text-primary-100">
              Join thousands of users who are transforming their health with NutriNexus
            </p>
            {!user && (
              <Link to="/register" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4 inline-block">
                Sign Up Now
              </Link>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

