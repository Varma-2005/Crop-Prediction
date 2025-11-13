import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();
  const [selectedAlgo, setSelectedAlgo] = useState(null);

  const algorithms = [
    {
      id: 1,
      name: "Decision Tree",
      description: "High accuracy predictions with clear decision paths",
      accuracy: "94%",
      image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      name: "Naive Bayes",
      description: "Probabilistic approach for reliable forecasting",
      accuracy: "89%",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      name: "K-Nearest Neighbors",
      description: "Pattern recognition based on similar conditions",
      accuracy: "91%",
      image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400&h=300&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1600&h=900&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.4)"
          }}
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-24 sm:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.h1 
              className="text-5xl sm:text-7xl font-bold text-white mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Smart Crop Prediction
            </motion.h1>
            <motion.p 
              className="text-xl sm:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              AI-powered recommendations based on soil analysis, weather patterns, and nutrient availability
            </motion.p>
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/predict')}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold shadow-xl transition-all"
            >
              Get Started →
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Powered by Advanced Machine Learning
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our system uses multiple algorithms to provide the most accurate crop recommendations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {algorithms.map((algo, index) => (
            <motion.div
              key={algo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              onHoverStart={() => setSelectedAlgo(algo.id)}
              onHoverEnd={() => setSelectedAlgo(null)}
              className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transition-shadow hover:shadow-2xl"
            >
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={algo.image}
                  alt={algo.name}
                  className="w-full h-full object-cover"
                  animate={{
                    scale: selectedAlgo === algo.id ? 1.1 : 1
                  }}
                  transition={{ duration: 0.4 }}
                />
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  {algo.accuracy}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {algo.name}
                </h3>
                <p className="text-gray-600">
                  {algo.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Animated Feature Showcase */}
      <div className="relative py-20 mt-16 overflow-hidden bg-gradient-to-r from-green-500 via-green-600 to-emerald-600">
        {/* Animated Background Elements */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 80, 0],
            rotate: [0, -180, -360]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-10 right-20 w-40 h-40 bg-white/10 rounded-full blur-xl"
        />
        <motion.div
          animate={{
            x: [0, 60, 0],
            y: [0, -30, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/2 right-1/4 w-24 h-24 bg-white/10 rounded-full blur-xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Advanced Agricultural Intelligence
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-12">
              Combining cutting-edge machine learning with real-world farming expertise
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
              >
                <div className="mb-4 h-24 flex items-center justify-center">
                  <motion.img
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=200&h=200&fit=crop"
                    alt="Soil Analysis"
                    className="w-20 h-20 rounded-full object-cover shadow-lg"
                  />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Soil Analysis</h3>
                <p className="text-white/80">Comprehensive nutrient and pH level evaluation</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotate: -2 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
              >
                <div className="mb-4 h-24 flex items-center justify-center">
                  <motion.img
                    animate={{ y: [0, -15, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    src="https://images.unsplash.com/photo-1592210454359-9043f067919b?w=200&h=200&fit=crop"
                    alt="Weather Tracking"
                    className="w-20 h-20 rounded-full object-cover shadow-lg"
                  />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Weather Tracking</h3>
                <p className="text-white/80">Real-time climate and rainfall monitoring</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
              >
                <div className="mb-4 h-24 flex items-center justify-center">
                  <motion.img
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=200&h=200&fit=crop"
                    alt="Precision Results"
                    className="w-20 h-20 rounded-full object-cover shadow-lg"
                  />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Precision Results</h3>
                <p className="text-white/80">Accurate predictions for optimal yields</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Optimize Your Farming?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Get personalized crop recommendations based on your land's unique conditions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/predict')}
              className="bg-gray-900 hover:bg-gray-800 text-white px-10 py-4 rounded-lg text-lg font-semibold shadow-xl transition-all"
            >
              Start Prediction Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/model-info')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-lg text-lg font-semibold shadow-xl transition-all"
            >
              Learn About Our Models
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default HomePage;