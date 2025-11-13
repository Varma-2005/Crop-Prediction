import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { BarChart, Bar, PieChart, Pie, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, ScatterChart, Scatter, ZAxis, LineChart, Line, Area, AreaChart } from 'recharts';

function ResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { predictions, inputs, accuracies, topCrops, cropVotes, analysis, decisionTreeRules } = location.state || {};

  if (!predictions) {
    navigate('/predict');
    return null;
  }

  const models = [
    { 
      name: 'Decision Tree', 
      key: 'decision_tree', 
      color: 'green',
      gradient: 'from-green-100 to-green-50',
      image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400&h=300&fit=crop',
      accuracy: accuracies?.decision_tree || 94
    },
    { 
      name: 'Naive Bayes', 
      key: 'naive_bayes', 
      color: 'blue',
      gradient: 'from-blue-100 to-blue-50',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
      accuracy: accuracies?.naive_bayes || 89
    },
    { 
      name: 'K-NN', 
      key: 'knn', 
      color: 'purple',
      gradient: 'from-purple-100 to-purple-50',
      image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400&h=300&fit=crop',
      accuracy: accuracies?.knn || 91
    }
  ];

  // Find best performing model
  const bestModel = models.reduce((prev, current) => 
    (prev.accuracy > current.accuracy) ? prev : current
  );

  // Check if all models agree
  const allPredictions = models.map(m => predictions[m.key]);
  const allAgree = allPredictions.every(pred => pred === allPredictions[0]);

  // COMPREHENSIVE CHART DATA PREPARATION
  const COLORS = ['#10b981', '#3b82f6', '#a855f7', '#f59e0b', '#ef4444'];

  // 1. NPK Nutrients Data
  const npkData = [
    { name: 'Nitrogen (N)', value: parseFloat(inputs.nitrogen), color: '#ef4444', fill: '#ef4444' },
    { name: 'Phosphorus (P)', value: parseFloat(inputs.phosphorus), color: '#f59e0b', fill: '#f59e0b' },
    { name: 'Potassium (K)', value: parseFloat(inputs.potassium), color: '#ec4899', fill: '#ec4899' }
  ];

  // 2. Environmental Parameters Data
  const environmentalData = [
    { parameter: 'Temperature', value: parseFloat(inputs.temperature), unit: '°C', range: [10, 45], color: '#ef4444' },
    { parameter: 'Humidity', value: parseFloat(inputs.humidity), unit: '%', range: [30, 100], color: '#3b82f6' },
    { parameter: 'Wind Speed', value: parseFloat(inputs.wind_speed), unit: 'km/h', range: [0, 50], color: '#8b5cf6' },
    { parameter: 'Soil pH', value: parseFloat(inputs.soil_ph), unit: 'pH', range: [4, 9], color: '#10b981' },
    { parameter: 'Soil Quality', value: parseFloat(inputs.soil_quality), unit: '/10', range: [1, 10], color: '#f59e0b' }
  ];

  // 3. Multi-parameter Scatter Plot Data - ENHANCED with better spacing
  const multiScatterData = [
    { 
      x: parseFloat(inputs.temperature), 
      y: parseFloat(inputs.humidity), 
      z: parseFloat(inputs.nitrogen),
      name: 'Nitrogen',
      category: 'NPK Nutrient',
      color: '#ef4444',
      size: Math.max(parseFloat(inputs.nitrogen) * 3, 100),
      offset: { x: 0, y: 0 } // Center
    },
    { 
      x: parseFloat(inputs.temperature) + 2, // Slight offset to prevent overlap
      y: parseFloat(inputs.humidity) + 3, 
      z: parseFloat(inputs.phosphorus),
      name: 'Phosphorus',
      category: 'NPK Nutrient',
      color: '#f59e0b',
      size: Math.max(parseFloat(inputs.phosphorus) * 3, 100),
      offset: { x: 2, y: 3 }
    },
    { 
      x: parseFloat(inputs.temperature) - 2, // Offset in different direction
      y: parseFloat(inputs.humidity) + 3, 
      z: parseFloat(inputs.potassium),
      name: 'Potassium',
      category: 'NPK Nutrient',
      color: '#ec4899',
      size: Math.max(parseFloat(inputs.potassium) * 3, 100),
      offset: { x: -2, y: 3 }
    },
    { 
      x: parseFloat(inputs.soil_ph) * 10, 
      y: parseFloat(inputs.soil_quality) * 10, 
      z: 50,
      name: 'Soil Condition',
      category: 'Soil Parameters',
      color: '#10b981',
      size: Math.max(parseFloat(inputs.soil_quality) * 15, 100),
      offset: { x: 0, y: 0 }
    }
  ];

  // 4. Heatmap Data - Soil Nutrients Correlation
  const heatmapData = [
    { nutrient: 'N', N: 100, P: Math.abs(parseFloat(inputs.nitrogen) - parseFloat(inputs.phosphorus)), K: Math.abs(parseFloat(inputs.nitrogen) - parseFloat(inputs.potassium)) },
    { nutrient: 'P', N: Math.abs(parseFloat(inputs.phosphorus) - parseFloat(inputs.nitrogen)), P: 100, K: Math.abs(parseFloat(inputs.phosphorus) - parseFloat(inputs.potassium)) },
    { nutrient: 'K', N: Math.abs(parseFloat(inputs.potassium) - parseFloat(inputs.nitrogen)), P: Math.abs(parseFloat(inputs.potassium) - parseFloat(inputs.phosphorus)), K: 100 }
  ];

  // 5. Line Chart Data - Parameter Ranges
  const parameterRanges = [
    { param: 'Temp', optimal: 25, your: parseFloat(inputs.temperature), min: 15, max: 35 },
    { param: 'Humidity', optimal: 65, your: parseFloat(inputs.humidity), min: 50, max: 80 },
    { param: 'pH', optimal: 6.5, your: parseFloat(inputs.soil_ph), min: 5.5, max: 7.5 },
    { param: 'Quality', optimal: 8, your: parseFloat(inputs.soil_quality), min: 6, max: 10 }
  ];

  // 6. Histogram Data - Distribution of Values
  const histogramData = [
    { range: '0-20', N: parseFloat(inputs.nitrogen) <= 20 ? parseFloat(inputs.nitrogen) : 0, P: parseFloat(inputs.phosphorus) <= 20 ? parseFloat(inputs.phosphorus) : 0, K: parseFloat(inputs.potassium) <= 20 ? parseFloat(inputs.potassium) : 0 },
    { range: '21-40', N: parseFloat(inputs.nitrogen) > 20 && parseFloat(inputs.nitrogen) <= 40 ? parseFloat(inputs.nitrogen) : 0, P: parseFloat(inputs.phosphorus) > 20 && parseFloat(inputs.phosphorus) <= 40 ? parseFloat(inputs.phosphorus) : 0, K: parseFloat(inputs.potassium) > 20 && parseFloat(inputs.potassium) <= 40 ? parseFloat(inputs.potassium) : 0 },
    { range: '41-60', N: parseFloat(inputs.nitrogen) > 40 && parseFloat(inputs.nitrogen) <= 60 ? parseFloat(inputs.nitrogen) : 0, P: parseFloat(inputs.phosphorus) > 40 && parseFloat(inputs.phosphorus) <= 60 ? parseFloat(inputs.phosphorus) : 0, K: parseFloat(inputs.potassium) > 40 && parseFloat(inputs.potassium) <= 60 ? parseFloat(inputs.potassium) : 0 },
    { range: '61-80', N: parseFloat(inputs.nitrogen) > 60 && parseFloat(inputs.nitrogen) <= 80 ? parseFloat(inputs.nitrogen) : 0, P: parseFloat(inputs.phosphorus) > 60 && parseFloat(inputs.phosphorus) <= 80 ? parseFloat(inputs.phosphorus) : 0, K: parseFloat(inputs.potassium) > 60 && parseFloat(inputs.potassium) <= 80 ? parseFloat(inputs.potassium) : 0 },
    { range: '81-100', N: parseFloat(inputs.nitrogen) > 80 ? parseFloat(inputs.nitrogen) : 0, P: parseFloat(inputs.phosphorus) > 80 ? parseFloat(inputs.phosphorus) : 0, K: parseFloat(inputs.potassium) > 80 ? parseFloat(inputs.potassium) : 0 }
  ];

  // 7. All Parameters Comparison
  const allParametersData = [
    { name: 'N', value: parseFloat(inputs.nitrogen), category: 'Nutrient' },
    { name: 'P', value: parseFloat(inputs.phosphorus), category: 'Nutrient' },
    { name: 'K', value: parseFloat(inputs.potassium), category: 'Nutrient' },
    { name: 'Temp', value: parseFloat(inputs.temperature), category: 'Climate' },
    { name: 'Humidity', value: parseFloat(inputs.humidity), category: 'Climate' },
    { name: 'Wind', value: parseFloat(inputs.wind_speed), category: 'Climate' },
    { name: 'pH', value: parseFloat(inputs.soil_ph), category: 'Soil' },
    { name: 'Quality', value: parseFloat(inputs.soil_quality), category: 'Soil' }
  ];

  // 8. Model Accuracy Data
  const modelAccuracyData = models.map(model => ({
    name: model.name,
    accuracy: model.accuracy
  }));

  // 9. Top Crops Pie Chart
  const topCropsData = topCrops ? topCrops.slice(0, 5).map((crop, index) => ({
    name: crop.crop,
    value: crop.confidence,
    color: COLORS[index]
  })) : [];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-green-600 to-emerald-600 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <button
              onClick={() => navigate('/predict')}
              className="mb-6 text-white hover:text-green-100 font-semibold flex items-center gap-2 transition-colors"
            >
              ← New Prediction
            </button>
            <h1 className="text-4xl sm:text-5xl font-bold text-white text-center">
              Your Crop Recommendations
            </h1>
            <p className="text-xl text-white/90 text-center mt-4">
              Based on your soil and environmental conditions
            </p>
          </motion.div>
        </div>
      </div>

      {/* Results Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Consensus Alert */}
          {allAgree && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-8 p-6 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl shadow-lg"
            >
              <div className="flex items-center gap-3 text-white">
                <span className="text-4xl">✅</span>
                <div>
                  <h3 className="text-2xl font-bold">All Models Agree!</h3>
                  <p className="text-lg">High confidence recommendation: <span className="font-bold">{allPredictions[0]}</span></p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Model Predictions */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              AI Model Predictions
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {models.map((model, index) => (
                <motion.div
                  key={model.key}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.2, duration: 0.6 }}
                  whileHover={{ y: -10 }}
                  className={`bg-white rounded-xl shadow-lg overflow-hidden transition-shadow hover:shadow-2xl ${
                    model.key === bestModel.key ? 'ring-4 ring-yellow-400' : ''
                  }`}
                >
                  {model.key === bestModel.key && (
                    <div className="bg-gradient-to-r from-yellow-400 to-amber-500 text-center py-2">
                      <span className="text-white font-bold text-sm">🏆 Best Performer</span>
                    </div>
                  )}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={model.image}
                      alt={model.name}
                      className="w-full h-full object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${model.gradient} opacity-40`} />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                      <span className="text-sm font-bold text-gray-800">{model.accuracy}% Accuracy</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className={`text-xl font-bold text-${model.color}-700 mb-2`}>
                      {model.name}
                    </h3>
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Recommended Crop:</p>
                      <p className={`text-2xl font-bold text-${model.color}-900`}>
                        {predictions[model.key]}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* NEW: Detailed Prediction Analysis & Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              🔍 Detailed Prediction Analysis
            </h2>

            {/* Overall Recommendation Summary */}
            <div className="mb-8 p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-2 border-green-300">
              <h3 className="text-2xl font-bold text-green-900 mb-4 flex items-center gap-2">
                <span>✅</span> Our Final Recommendation
              </h3>
              <div className="space-y-3">
                <p className="text-lg">
                  <strong className="text-green-800">Best Crop to Plant:</strong> 
                  <span className="ml-2 text-2xl font-bold text-green-600">
                    {topCrops && topCrops.length > 0 ? topCrops[0].crop : (analysis?.consensus_crop || predictions.decision_tree)}
                  </span>
                </p>
                <p className="text-gray-700">
                  <strong>Confidence Level:</strong> {topCrops && topCrops.length > 0 ? topCrops[0].confidence : (analysis?.consensus_percentage || '100')}% 
                  {cropVotes && cropVotes.length > 0 && ` (${cropVotes[0].votes} out of 3 models ${cropVotes[0].votes === 1 ? 'recommends' : 'recommend'} this)`}
                </p>
                <p className="text-gray-700">
                  <strong>Why this crop?</strong> Based on your soil conditions (pH: {inputs.soil_ph}, Quality: {inputs.soil_quality}/10), 
                  climate factors (Temperature: {inputs.temperature}°C, Humidity: {inputs.humidity}%), 
                  and nutrient levels (N:{inputs.nitrogen}, P:{inputs.phosphorus}, K:{inputs.potassium}), 
                  {topCrops && topCrops.length > 0 ? topCrops[0].crop : (analysis?.consensus_crop || predictions.decision_tree)} shows the highest compatibility with your field parameters.
                </p>
                
                {/* Show if this matches consensus */}
                {topCrops && topCrops.length > 0 && cropVotes && cropVotes.length > 0 && (
                  <div className="mt-4 p-3 bg-white rounded-lg border-2 border-green-300">
                    <p className="text-sm font-semibold text-gray-800">
                      {cropVotes[0].votes === 3 ? (
                        <span className="text-green-700">✅ Perfect Agreement: All 3 models recommend {topCrops[0].crop}</span>
                      ) : cropVotes[0].votes === 2 ? (
                        <span className="text-blue-700">✅ Strong Consensus: 2 out of 3 models recommend {topCrops[0].crop}</span>
                      ) : (
                        <span className="text-orange-700">⚠️ Split Decision: Models suggest different crops - {topCrops[0].crop} has highest probability</span>
                      )}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Model-by-Model Comparison */}
            <h3 className="text-2xl font-bold text-gray-800 mb-6">📊 Model-by-Model Breakdown</h3>
            
            <div className="space-y-6">
              {/* Decision Tree Analysis */}
              <div className="border-l-4 border-green-500 pl-6 py-4 bg-green-50 rounded-r-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-xl font-bold text-green-900 flex items-center gap-2">
                      🌳 Decision Tree Prediction
                    </h4>
                    <p className="text-sm text-gray-600">Highest Accuracy: {accuracies.decision_tree}%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-green-700">{predictions.decision_tree}</p>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm text-gray-700">
                  <p><strong>Why this prediction?</strong></p>
                  <ul className="list-disc ml-5 space-y-1">
                    <li>Decision Tree analyzed your data through a series of rule-based decisions</li>
                    <li>Most reliable model with {accuracies.decision_tree}% accuracy on test data</li>
                    <li>Uses hierarchical splitting based on feature importance</li>
                    <li>This crop matches the optimal conditions identified by the tree's decision rules</li>
                  </ul>
                  
                  <div className="mt-3 p-3 bg-white rounded border border-green-200">
                    <p className="font-semibold text-green-800 mb-2">✅ Strengths of this prediction:</p>
                    <ul className="list-disc ml-5 text-xs">
                      <li>Highest model accuracy - Most trustworthy prediction</li>
                      <li>Clear decision path based on your exact input values</li>
                      <li>Handles complex feature interactions effectively</li>
                      <li>Good for understanding "why" this crop was chosen</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Naive Bayes Analysis */}
              <div className="border-l-4 border-blue-500 pl-6 py-4 bg-blue-50 rounded-r-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-xl font-bold text-blue-900 flex items-center gap-2">
                      🧠 Naive Bayes Prediction
                    </h4>
                    <p className="text-sm text-gray-600">Probabilistic Model: {accuracies.naive_bayes}%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-blue-700">{predictions.naive_bayes}</p>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm text-gray-700">
                  <p><strong>Why this prediction?</strong></p>
                  <ul className="list-disc ml-5 space-y-1">
                    <li>Calculates probability of each crop based on your input features</li>
                    <li>Assumes features are independent (simplified approach)</li>
                    <li>Fast prediction with {accuracies.naive_bayes}% accuracy</li>
                    <li>This crop has the highest calculated probability for your conditions</li>
                  </ul>
                  
                  <div className="mt-3 p-3 bg-white rounded border border-blue-200">
                    {predictions.naive_bayes === predictions.decision_tree ? (
                      <>
                        <p className="font-semibold text-green-800 mb-2">✅ Agrees with Decision Tree:</p>
                        <ul className="list-disc ml-5 text-xs">
                          <li>Both models independently recommend the same crop</li>
                          <li>Increases confidence in this recommendation</li>
                          <li>Probabilistic approach confirms rule-based decision</li>
                        </ul>
                      </>
                    ) : (
                      <>
                        <p className="font-semibold text-orange-800 mb-2">⚠️ Different prediction from Decision Tree:</p>
                        <ul className="list-disc ml-5 text-xs">
                          <li>Naive Bayes may be picking up on different feature patterns</li>
                          <li>Consider this as a strong alternative crop option</li>
                          <li>Probability-based approach sometimes identifies secondary suitable crops</li>
                          <li>Lower accuracy than Decision Tree - treat as backup option</li>
                        </ul>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* KNN Analysis */}
              <div className="border-l-4 border-purple-500 pl-6 py-4 bg-purple-50 rounded-r-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-xl font-bold text-purple-900 flex items-center gap-2">
                      👥 K-Nearest Neighbors Prediction
                    </h4>
                    <p className="text-sm text-gray-600">Pattern Matching: {accuracies.knn}%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-purple-700">{predictions.knn}</p>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm text-gray-700">
                  <p><strong>Why this prediction?</strong></p>
                  <ul className="list-disc ml-5 space-y-1">
                    <li>Compares your data to similar historical cases in training data</li>
                    <li>Finds the 5 most similar past scenarios and their crop outcomes</li>
                    <li>Prediction based on majority vote of nearest neighbors</li>
                    <li>This crop was most common among fields with similar conditions to yours</li>
                  </ul>
                  
                  <div className="mt-3 p-3 bg-white rounded border border-purple-200">
                    {predictions.knn === predictions.decision_tree ? (
                      <>
                        <p className="font-semibold text-green-800 mb-2">✅ Agrees with Decision Tree:</p>
                        <ul className="list-disc ml-5 text-xs">
                          <li>Pattern recognition confirms rule-based recommendation</li>
                          <li>Historical data supports this crop for your conditions</li>
                          <li>Strong consensus between different algorithmic approaches</li>
                        </ul>
                      </>
                    ) : (
                      <>
                        <p className="font-semibold text-orange-800 mb-2">⚠️ Different prediction from Decision Tree:</p>
                        <ul className="list-disc ml-5 text-xs">
                          <li>KNN found similar historical cases with different outcomes</li>
                          <li>Your parameters might be at a boundary between crop types</li>
                          <li>Consider this as a viable alternative based on past successes</li>
                          <li>Moderate accuracy - good secondary recommendation</li>
                        </ul>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Consensus Analysis */}
            <div className="mt-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border-2 border-indigo-300">
              <h3 className="text-2xl font-bold text-indigo-900 mb-4">🎯 Model Consensus Analysis</h3>
              
              {allAgree ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-green-700">
                    <span className="text-4xl">✅</span>
                    <p className="text-lg font-bold">Perfect Agreement - Highest Confidence!</p>
                  </div>
                  <p className="text-gray-700">
                    All three models independently arrived at the same conclusion: <strong className="text-green-700">{predictions.decision_tree}</strong> 
                    is the best crop for your field conditions.
                  </p>
                  <div className="bg-white p-4 rounded-lg border border-green-200 mt-4">
                    <p className="font-semibold text-gray-800 mb-2">Why you can trust this recommendation:</p>
                    <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
                      <li><strong>Multiple validations:</strong> Three different algorithms using completely different approaches all agree</li>
                      <li><strong>No ambiguity:</strong> Your soil and climate parameters clearly match this crop's requirements</li>
                      <li><strong>Statistical significance:</strong> 100% model consensus indicates very strong evidence</li>
                      <li><strong>Risk minimization:</strong> Unanimous agreement reduces uncertainty in crop selection</li>
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-orange-700">
                    <span className="text-4xl">⚖️</span>
                    <p className="text-lg font-bold">Mixed Predictions - Multiple Viable Options</p>
                  </div>
                  <p className="text-gray-700">
                    Models show different recommendations. This suggests your field parameters support multiple crop types.
                  </p>
                  
                  <div className="bg-white p-4 rounded-lg border border-orange-200 mt-4">
                    <p className="font-semibold text-gray-800 mb-3">What this means for you:</p>
                    
                    <div className="space-y-3 text-sm">
                      <div className="p-3 bg-green-50 rounded border-l-4 border-green-500">
                        <p className="font-semibold text-green-800">
                          Primary Recommendation: {topCrops && topCrops.length > 0 ? topCrops[0].crop : predictions.decision_tree}
                        </p>
                        <p className="text-gray-700 mt-1">
                          {topCrops && topCrops.length > 0 ? (
                            <>This crop has the highest suitability score ({topCrops[0].confidence}%) based on comprehensive analysis of all your parameters.</>
                          ) : (
                            <>Follow the Decision Tree prediction ({accuracies.decision_tree}% accuracy) as your primary choice. This is the most reliable model and should be your main consideration.</>
                          )}
                        </p>
                      </div>
                      
                      <div className="p-3 bg-blue-50 rounded border-l-4 border-blue-500">
                        <p className="font-semibold text-blue-800">Alternative Options:</p>
                        {topCrops && topCrops.length > 1 ? (
                          <ul className="text-gray-700 mt-1 list-disc ml-5">
                            {topCrops.slice(1, 3).map((crop, idx) => (
                              <li key={idx}>{crop.crop} - {crop.confidence}% confidence</li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-gray-700 mt-1">
                            {predictions.naive_bayes !== predictions.decision_tree && `• ${predictions.naive_bayes} (from Naive Bayes)`}
                            {predictions.knn !== predictions.decision_tree && predictions.knn !== predictions.naive_bayes && `\n• ${predictions.knn} (from KNN)`}
                          </p>
                        )}
                        <p className="text-gray-600 text-xs mt-2">
                          These are valid alternatives if you want crop rotation or market diversification.
                        </p>
                      </div>
                      
                      <div className="p-3 bg-yellow-50 rounded border-l-4 border-yellow-500">
                        <p className="font-semibold text-yellow-800">Why predictions differ:</p>
                        <ul className="list-disc ml-5 text-gray-700 mt-1">
                          <li>Your parameters may be at the boundary between crop suitability zones</li>
                          <li>Multiple crops might perform similarly well in your conditions</li>
                          <li>Different models weight features differently (e.g., pH vs temperature)</li>
                          <li>Consider soil amendments to optimize for the primary recommendation</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Parameter Optimization Suggestions */}
            <div className="mt-8 p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl border-2 border-amber-300">
              <h3 className="text-2xl font-bold text-amber-900 mb-4">💡 How to Improve Your Results</h3>
              
              <div className="space-y-4 text-sm">
                {/* Soil pH optimization */}
                {(parseFloat(inputs.soil_ph) < 6 || parseFloat(inputs.soil_ph) > 7.5) && (
                  <div className="p-3 bg-white rounded border-l-4 border-amber-500">
                    <p className="font-semibold text-amber-800">Soil pH Adjustment Needed:</p>
                    <p className="text-gray-700 mt-1">
                      Your pH ({inputs.soil_ph}) is {parseFloat(inputs.soil_ph) < 6 ? 'too acidic' : 'too alkaline'}. 
                      Optimal range is 6.0-7.5. {parseFloat(inputs.soil_ph) < 6 ? 
                        'Add lime to raise pH.' : 
                        'Add sulfur or organic matter to lower pH.'}
                    </p>
                  </div>
                )}
                
                {/* Nutrient optimization */}
                {(parseFloat(inputs.nitrogen) < 40 || parseFloat(inputs.phosphorus) < 30 || parseFloat(inputs.potassium) < 30) && (
                  <div className="p-3 bg-white rounded border-l-4 border-amber-500">
                    <p className="font-semibold text-amber-800">Nutrient Deficiencies Detected:</p>
                    <ul className="list-disc ml-5 text-gray-700 mt-1">
                      {parseFloat(inputs.nitrogen) < 40 && <li>Nitrogen is low ({inputs.nitrogen} kg/ha). Apply urea or ammonium nitrate.</li>}
                      {parseFloat(inputs.phosphorus) < 30 && <li>Phosphorus is low ({inputs.phosphorus} kg/ha). Use phosphate fertilizers.</li>}
                      {parseFloat(inputs.potassium) < 30 && <li>Potassium is low ({inputs.potassium} kg/ha). Apply potash or wood ash.</li>}
                    </ul>
                  </div>
                )}
                
                {/* Soil quality */}
                {parseFloat(inputs.soil_quality) < 7 && (
                  <div className="p-3 bg-white rounded border-l-4 border-amber-500">
                    <p className="font-semibold text-amber-800">Soil Quality Enhancement:</p>
                    <p className="text-gray-700 mt-1">
                      Quality score: {inputs.soil_quality}/10. Improve by adding compost, practicing crop rotation, 
                      and maintaining organic matter levels above 3%.
                    </p>
                  </div>
                )}

                {/* All good message */}
                {parseFloat(inputs.soil_ph) >= 6 && parseFloat(inputs.soil_ph) <= 7.5 &&
                 parseFloat(inputs.nitrogen) >= 40 && parseFloat(inputs.phosphorus) >= 30 && 
                 parseFloat(inputs.potassium) >= 30 && parseFloat(inputs.soil_quality) >= 7 && (
                  <div className="p-4 bg-green-50 rounded border-2 border-green-400">
                    <p className="font-semibold text-green-800 flex items-center gap-2">
                      <span className="text-2xl">✅</span> Excellent Soil Conditions!
                    </p>
                    <p className="text-gray-700 mt-2">
                      Your field parameters are in optimal ranges. No major adjustments needed. 
                      Maintain current practices and monitor regularly.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* COMPREHENSIVE VISUALIZATION SECTION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">
              📊 Comprehensive Data Analysis
            </h2>
            <p className="text-gray-600 mb-8 text-center">
              Visual insights into your soil and environmental parameters
            </p>

            {/* Section 1: All Parameters Overview (moved to top) */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span>🌍</span> All Parameters Overview
              </h3>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl">
                <h4 className="text-lg font-bold text-gray-900 mb-4 text-center">Complete Input Parameters Analysis</h4>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={allParametersData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="name" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" label={{ value: 'Value', angle: -90, position: 'insideLeft' }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                      formatter={(value, name, props) => [value, props.payload.name]}
                    />
                    <Legend />
                    <Bar dataKey="value" name="Parameter Value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <p className="text-xs text-gray-600 mt-3 text-center">
                  ✓ Complete view of all 8 input parameters
                </p>
              </div>

              <div className="mt-6 bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <p className="text-sm text-gray-700">
                  <strong>💡 What This Means:</strong> This chart shows all your input parameters at a glance. Higher bars indicate larger values. 
                  Parameters include NPK nutrients (N, P, K), climate factors (Temperature, Humidity, Wind), and soil properties (pH, Quality).
                </p>
              </div>
            </div>

            {/* Section 2: Enhanced Multi-Dimensional Scatter Plot */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span>📍</span> Multi-Parameter Analysis (Scatter Plot)
              </h3>

              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl">
                <h4 className="text-lg font-bold text-gray-900 mb-4 text-center">Temperature vs Humidity with Nutrient Levels</h4>
                
                <ResponsiveContainer width="100%" height={450}>
                  <ScatterChart margin={{ top: 20, right: 30, bottom: 70, left: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      type="number" 
                      dataKey="x" 
                      name="Temperature/pH×10" 
                      stroke="#6b7280"
                      label={{ 
                        value: 'Temperature (°C) / Soil pH×10', 
                        position: 'insideBottom', 
                        offset: -15, 
                        style: { fontWeight: 'bold', fontSize: 14 } 
                      }}
                      domain={[0, 100]}
                      ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]}
                    />
                    <YAxis 
                      type="number" 
                      dataKey="y" 
                      name="Humidity/Quality×10" 
                      stroke="#6b7280"
                      label={{ 
                        value: 'Humidity (%) / Soil Quality×10', 
                        angle: -90, 
                        position: 'insideLeft', 
                        style: { fontWeight: 'bold', fontSize: 14 } 
                      }}
                      domain={[0, 100]}
                      ticks={[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]}
                    />
                    <ZAxis 
                      type="number" 
                      dataKey="size" 
                      range={[200, 1500]} 
                      name="Concentration"
                    />
                    <Tooltip 
                      cursor={{ strokeDasharray: '3 3', stroke: '#6366f1', strokeWidth: 2 }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-white p-4 rounded-lg shadow-2xl border-2 border-indigo-300">
                              <div className="flex items-center gap-2 mb-3">
                                <div 
                                  className="w-4 h-4 rounded-full" 
                                  style={{ backgroundColor: data.color }}
                                />
                                <p className="font-bold text-lg text-gray-900">{data.name}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-sm text-gray-700">
                                  <strong>Category:</strong> {data.category}
                                </p>
                                {data.name === 'Soil Condition' ? (
                                  <>
                                    <p className="text-sm text-gray-700">
                                      <strong>Soil pH:</strong> {parseFloat(inputs.soil_ph).toFixed(1)} 
                                      <span className="ml-2 text-xs">(×10 = {(parseFloat(inputs.soil_ph) * 10).toFixed(0)} on chart)</span>
                                    </p>
                                    <p className="text-sm text-gray-700">
                                      <strong>Quality:</strong> {parseFloat(inputs.soil_quality).toFixed(1)}/10
                                      <span className="ml-2 text-xs">(×10 = {(parseFloat(inputs.soil_quality) * 10).toFixed(0)} on chart)</span>
                                    </p>
                                    <p className="text-xs text-gray-500 mt-2 pt-2 border-t">
                                      Green bubble represents overall soil condition
                                    </p>
                                  </>
                                ) : (
                                  <>
                                    <p className="text-sm text-gray-700">
                                      <strong>Temperature:</strong> {inputs.temperature}°C
                                    </p>
                                    <p className="text-sm text-gray-700">
                                      <strong>Humidity:</strong> {inputs.humidity}%
                                    </p>
                                    <p className="text-sm font-bold text-indigo-700 mt-2 pt-2 border-t">
                                      {data.name} Level: {data.z} kg/ha
                                    </p>
                                    <p className="text-xs text-gray-500">
                                      Bubble size represents concentration
                                    </p>
                                  </>
                                )}
                              </div>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Legend 
                      wrapperStyle={{ paddingTop: '20px' }}
                      content={() => (
                        <div className="flex flex-wrap justify-center gap-3 mt-6">
                          {multiScatterData.map((entry, index) => (
                            <div 
                              key={`legend-${index}`} 
                              className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg border-2 border-gray-200 hover:border-indigo-300 transition-colors shadow-sm"
                            >
                              <div 
                                className="w-5 h-5 rounded-full border-2 border-white shadow-md" 
                                style={{ backgroundColor: entry.color }}
                              />
                              <div>
                                <span className="text-sm font-semibold text-gray-800">{entry.name}</span>
                                <p className="text-xs text-gray-500">{entry.z} {entry.name === 'Soil Condition' ? 'quality' : 'kg/ha'}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    />
                    
                    {/* Render each data point with enhanced visibility */}
                    {multiScatterData.map((entry, index) => (
                      <Scatter 
                        key={`scatter-${index}`}
                        name={entry.name} 
                        data={[entry]} 
                        fill={entry.color}
                        shape={(props) => {
                          const { cx, cy, fill } = props;
                          const radius = Math.sqrt(entry.size / Math.PI);
                          
                          return (
                            <g>
                              {/* Outer glow effect */}
                              <circle 
                                cx={cx} 
                                cy={cy} 
                                r={radius + 4} 
                                fill={fill} 
                                fillOpacity={0.2}
                              />
                              
                              {/* Main bubble */}
                              <circle 
                                cx={cx} 
                                cy={cy} 
                                r={radius} 
                                fill={fill} 
                                fillOpacity={0.7}
                                stroke={fill}
                                strokeWidth={3}
                              />
                              
                              {/* Inner highlight */}
                              <circle 
                                cx={cx - radius/3} 
                                cy={cy - radius/3} 
                                r={radius/4} 
                                fill="white" 
                                fillOpacity={0.4}
                              />
                              
                              {/* Label */}
                              <text 
                                x={cx} 
                                y={cy} 
                                textAnchor="middle" 
                                dominantBaseline="middle"
                                className="font-bold"
                                style={{ fontSize: Math.max(radius/2, 12) }}
                                fill="white"
                                stroke={fill}
                                strokeWidth={0.5}
                              >
                                {entry.name.charAt(0)}
                              </text>
                              
                              {/* Value label below bubble */}
                              <text 
                                x={cx} 
                                y={cy + radius + 15} 
                                textAnchor="middle" 
                                className="text-xs font-semibold"
                                fill={fill}
                              >
                                {entry.z}
                              </text>
                            </g>
                          );
                        }}
                      />
                    ))}

                    {/* Reference zones */}
                    <defs>
                      {/* Optimal climate zone (20-30°C, 50-70% humidity) */}
                      <rect 
                        x="20" 
                        y="50" 
                        width="10" 
                        height="20" 
                        fill="#10b98110" 
                        stroke="#10b981" 
                        strokeWidth="1"
                        strokeDasharray="4"
                      />
                    </defs>
                  </ScatterChart>
                </ResponsiveContainer>

                <div className="mt-6 space-y-4">
                  {/* Information Cards */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-lg border-l-4 border-red-500 shadow-sm">
                      <h5 className="font-bold text-red-700 mb-2 flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-red-500"></span>
                        Nitrogen (N) - Leaf Growth
                      </h5>
                      <p className="text-sm text-gray-700">
                        <strong>Your Value:</strong> {inputs.nitrogen} kg/ha<br/>
                        <strong>Status:</strong> {parseFloat(inputs.nitrogen) > 60 ? '✅ High' : parseFloat(inputs.nitrogen) > 30 ? '⚠️ Medium' : '❌ Low'}
                        <br/>
                        <span className="text-xs text-gray-500">Position: ({inputs.temperature}°C, {inputs.humidity}%)</span>
                      </p>
                    </div>

                    <div className="bg-white p-4 rounded-lg border-l-4 border-orange-500 shadow-sm">
                      <h5 className="font-bold text-orange-700 mb-2 flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-orange-500"></span>
                        Phosphorus (P) - Root Development
                      </h5>
                      <p className="text-sm text-gray-700">
                        <strong>Your Value:</strong> {inputs.phosphorus} kg/ha<br/>
                        <strong>Status:</strong> {parseFloat(inputs.phosphorus) > 50 ? '✅ High' : parseFloat(inputs.phosphorus) > 25 ? '⚠️ Medium' : '❌ Low'}
                        <br/>
                        <span className="text-xs text-gray-500">Position: ({parseFloat(inputs.temperature)+2}°C, {parseFloat(inputs.humidity)+3}%)</span>
                      </p>
                    </div>

                    <div className="bg-white p-4 rounded-lg border-l-4 border-pink-500 shadow-sm">
                      <h5 className="font-bold text-pink-700 mb-2 flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-pink-500"></span>
                        Potassium (K) - Overall Health
                      </h5>
                      <p className="text-sm text-gray-700">
                        <strong>Your Value:</strong> {inputs.potassium} kg/ha<br/>
                        <strong>Status:</strong> {parseFloat(inputs.potassium) > 50 ? '✅ High' : parseFloat(inputs.potassium) > 25 ? '⚠️ Medium' : '❌ Low'}
                        <br/>
                        <span className="text-xs text-gray-500">Position: ({parseFloat(inputs.temperature)-2}°C, {parseFloat(inputs.humidity)+3}%)</span>
                      </p>
                    </div>

                    <div className="bg-white p-4 rounded-lg border-l-4 border-green-500 shadow-sm">
                      <h5 className="font-bold text-green-700 mb-2 flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full bg-green-500"></span>
                        Soil Condition - pH & Quality
                      </h5>
                      <p className="text-sm text-gray-700">
                        <strong>pH:</strong> {inputs.soil_ph} {parseFloat(inputs.soil_ph) >= 6 && parseFloat(inputs.soil_ph) <= 7 ? '✅' : '⚠️'}<br/>
                        <strong>Quality:</strong> {inputs.soil_quality}/10 {parseFloat(inputs.soil_quality) >= 7 ? '✅' : '⚠️'}
                        <br/>
                        <span className="text-xs text-gray-500">Position: (pH×10={parseFloat(inputs.soil_ph)*10}, Q×10={parseFloat(inputs.soil_quality)*10})</span>
                      </p>
                    </div>
                  </div>

                  {/* How to Read - Enhanced */}
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-5 rounded-lg border-2 border-blue-200">
                    <h5 className="font-bold text-blue-900 mb-4 text-lg">📖 How to Read This Advanced Scatter Plot:</h5>
                    <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700">
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <span className="font-bold text-blue-600">1.</span>
                          <div>
                            <strong>Bubble Size:</strong> Larger bubbles = higher nutrient concentration. Compare sizes to see which nutrient is most abundant.
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-bold text-blue-600">2.</span>
                          <div>
                            <strong>Colors:</strong> Red=Nitrogen, Orange=Phosphorus, Pink=Potassium, Green=Soil Condition
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-bold text-blue-600">3.</span>
                          <div>
                            <strong>X-Axis (Horizontal):</strong> Temperature (°C) for NPK nutrients, pH×10 for soil condition
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-start gap-2">
                          <span className="font-bold text-blue-600">4.</span>
                          <div>
                            <strong>Y-Axis (Vertical):</strong> Humidity (%) for NPK nutrients, Quality×10 for soil condition
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-bold text-blue-600">5.</span>
                          <div>
                            <strong>Position Clustering:</strong> NPK bubbles (red/orange/pink) are clustered together at temperature/humidity coordinates
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="font-bold text-blue-600">6.</span>
                          <div>
                            <strong>Green Bubble:</strong> Separate position showing soil pH and quality on different scale (×10 for visibility)
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t-2 border-blue-300">
                      <p className="text-sm">
                        <strong className="text-indigo-900">💡 Key Insight:</strong> NPK nutrients cluster together because they share the same climate conditions (temp/humidity). 
                        The green soil bubble appears separately because it uses pH and quality as coordinates. Hover over each bubble for detailed information!
                      </p>
                    </div>
                  </div>

                  {/* Climate & Soil Analysis */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-gradient-to-r from-red-50 to-orange-50 p-4 rounded-lg border border-orange-200">
                      <h5 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <span className="text-xl">🌡️</span> Climate Analysis
                      </h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center">
                          <span>Temperature:</span>
                          <span className="font-bold">{inputs.temperature}°C {parseFloat(inputs.temperature) >= 20 && parseFloat(inputs.temperature) <= 30 ? '✅ Optimal' : '⚠️ Check'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Humidity:</span>
                          <span className="font-bold">{inputs.humidity}% {parseFloat(inputs.humidity) >= 50 && parseFloat(inputs.humidity) <= 70 ? '✅ Optimal' : '⚠️ Check'}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span>Wind Speed:</span>
                          <span className="font-bold">{inputs.wind_speed} km/h {parseFloat(inputs.wind_speed) <= 20 ? '✅ Good' : '⚠️ High'}</span>
                        </div>
                        <div className="mt-3 pt-3 border-t border-orange-300">
                          <p className="text-xs text-gray-600">
                            <strong>Ideal Zone:</strong> 20-30°C temperature with 50-70% humidity
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                      <h5 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                        <span className="text-xl">🌱</span> NPK Balance Analysis
                      </h5>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center">
                          <span>N:P:K Ratio:</span>
                          <span className="font-bold font-mono bg-white px-2 py-1 rounded">
                            {Math.round(parseFloat(inputs.nitrogen)/10)}:
                            {Math.round(parseFloat(inputs.phosphorus)/10)}:
                            {Math.round(parseFloat(inputs.potassium)/10)}
                          </span>
                        </div>
                        <div className="mt-2 pt-2 border-t border-green-300">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-2 h-2 rounded-full bg-red-500"></span>
                            <span>N: {inputs.nitrogen} kg/ha</span>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                            <span>P: {inputs.phosphorus} kg/ha</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                            <span>K: {inputs.potassium} kg/ha</span>
                          </div>
                        </div>
                        <div className="mt-3 pt-3 border-t border-green-300">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-bold" style={{ color: Math.abs(parseFloat(inputs.nitrogen) - parseFloat(inputs.phosphorus)) < 20 && Math.abs(parseFloat(inputs.phosphorus) - parseFloat(inputs.potassium)) < 20 ? '#10b981' : '#ef4444' }}>
                              {Math.abs(parseFloat(inputs.nitrogen) - parseFloat(inputs.phosphorus)) < 20 && Math.abs(parseFloat(inputs.phosphorus) - parseFloat(inputs.potassium)) < 20 ? '✅ Well-balanced nutrient profile' : '⚠️ Consider nutrient balancing'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-600 mt-5 text-center font-medium">
                  ✓ Multi-dimensional visualization showing relationships between climate, soil, and nutrients
                </p>
              </div>

              <div className="mt-6 bg-yellow-50 p-5 rounded-lg border-2 border-yellow-300">
                <p className="text-sm text-gray-700 leading-relaxed">
                  <strong className="text-yellow-900">💡 Complete Analysis:</strong> This advanced scatter plot visualizes all your field parameters in one chart. 
                  The three NPK nutrient bubbles (red/orange/pink) cluster near coordinates ({inputs.temperature}°C, {inputs.humidity}%) representing your climate conditions, 
                  with bubble sizes showing relative concentrations. The green bubble sits separately at ({parseFloat(inputs.soil_ph)*10}, {parseFloat(inputs.soil_quality)*10}) 
                  representing soil pH and quality (multiplied by 10 for chart scale). Hover over any bubble to see complete details. 
                  <strong> Ideal conditions:</strong> balanced nutrient sizes with climate in the 20-30°C and 50-70% humidity zone.
                </p>
              </div>
            </div>

            {/* Section 3: Model Performance & Crops (renamed from Section 4) */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span>🤖</span> AI Model Performance & Recommendations
              </h3>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Model Accuracy Bar */}
                <div className="bg-gradient-to-br from-slate-50 to-gray-50 p-6 rounded-xl">
                  <h4 className="text-lg font-bold text-gray-900 mb-4 text-center">Model Accuracy Comparison</h4>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={modelAccuracyData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis type="number" domain={[80, 100]} stroke="#6b7280" />
                      <YAxis dataKey="name" type="category" stroke="#6b7280" width={100} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                        formatter={(value) => [`${value}%`, 'Accuracy']}
                      />
                      <Legend />
                      <Bar dataKey="accuracy" fill="#8b5cf6" name="Test Accuracy %" radius={[0, 8, 8, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                  <p className="text-xs text-gray-600 mt-3 text-center">
                    ✓ Higher bars = more reliable predictions
                  </p>
                </div>

                {/* Top Crops Pie */}
                {topCrops && (
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 text-center">Top 5 Crop Suitability</h4>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={topCropsData}
                          cx="50%"
                          cy="50%"
                          labelLine={true}
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          outerRadius={90}
                          dataKey="value"
                        >
                          {topCropsData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => `${value}% confidence`} />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                    <p className="text-xs text-gray-600 mt-3 text-center">
                      ✓ Larger slice = better match for your conditions
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Chart Legend Guide */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg border border-indigo-200">
              <h4 className="font-semibold text-indigo-900 mb-4 text-lg">📖 How to Interpret These Charts:</h4>
              <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-700">
                <div>
                  <strong>📊 Bar Charts:</strong> Compare values side-by-side. Taller bars mean higher values.
                </div>
                <div>
                  <strong>📍 Scatter Plots:</strong> Show relationship between multiple factors. Bubble size and position matter.
                </div>
                <div>
                  <strong>🥧 Pie Charts:</strong> Show proportions. Bigger slice = higher percentage.
                </div>
                <div>
                  <strong>📈 Model Accuracy:</strong> Higher percentages indicate more reliable predictions.
                </div>
                <div>
                  <strong>🎯 Consensus:</strong> More model agreement = higher confidence in recommendation.
                </div>
                <div>
                  <strong>💡 All Parameters:</strong> Overview of all environmental and soil inputs.
                </div>
              </div>
            </div>
          </motion.div>

          {/* Top Recommended Crops - Simple Progress Bars */}
          {topCrops && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                🌾 Top 5 Recommended Crops
              </h2>
              <p className="text-gray-600 mb-6 text-center">Ranked by suitability for your conditions</p>

              <div className="space-y-4">
                {topCrops.map((item, index) => (
                  <motion.div
                    key={item.crop}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold text-gray-400">#{index + 1}</span>
                        <span className="font-bold text-lg text-gray-900">{item.crop}</span>
                        {index === 0 && <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">Best</span>}
                      </div>
                      <span className="text-lg font-bold text-green-600">{item.confidence}%</span>
                    </div>
                    <div className="relative w-full h-6 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${item.confidence}%` }}
                        transition={{ delay: 0.9 + index * 0.1, duration: 0.8, ease: "easeOut" }}
                        className={`h-full ${
                          index === 0 ? 'bg-gradient-to-r from-green-500 to-emerald-600' :
                          index === 1 ? 'bg-gradient-to-r from-green-400 to-emerald-500' :
                          'bg-gradient-to-r from-green-300 to-emerald-400'
                        }`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Simple Model Consensus */}
          {cropVotes && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="bg-white rounded-xl shadow-lg p-8 mb-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                🗳️ Model Agreement
              </h2>
              <p className="text-gray-600 mb-6 text-center">How many AI models voted for each crop</p>

              <div className="grid md:grid-cols-3 gap-6">
                {cropVotes.map((vote, index) => (
                  <motion.div
                    key={vote.crop}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + index * 0.15, duration: 0.5 }}
                    className={`p-6 rounded-xl text-center ${
                      vote.votes === 3 ? 'bg-gradient-to-br from-green-100 to-emerald-100 border-4 border-green-400' :
                      vote.votes === 2 ? 'bg-gradient-to-br from-yellow-50 to-amber-50 border-2 border-yellow-300' :
                      'bg-gradient-to-br from-gray-50 to-slate-50 border-2 border-gray-300'
                    }`}
                  >
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{vote.crop}</h3>
                    
                    <div className="text-6xl font-bold mb-2" style={{
                      color: vote.votes === 3 ? '#10b981' : vote.votes === 2 ? '#f59e0b' : '#6b7280'
                    }}>
                      {vote.votes}/3
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3">models agree</p>
                    
                    <div className="flex justify-center gap-2">
                      {[...Array(3)].map((_, i) => (
                        <span key={i} className="text-3xl">
                          {i < vote.votes ? '✅' : '⚪'}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {analysis && (
                <div className="mt-6 bg-blue-50 p-6 rounded-lg border border-blue-200 text-center">
                  <p className="text-lg">
                    <strong>Our Recommendation:</strong> {analysis.consensus_crop} 
                    <span className="ml-2 text-blue-700">({analysis.consensus_percentage}% agreement)</span>
                  </p>
                </div>
              )}
            </motion.div>
          )}

          {/* Your Input Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              📋 Your Input Summary
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-lg text-center">
                <div className="text-3xl mb-2">🌡️</div>
                <div className="text-xs text-gray-600 mb-1">Temperature</div>
                <div className="text-2xl font-bold text-red-700">{inputs.temperature}°C</div>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg text-center">
                <div className="text-3xl mb-2">💧</div>
                <div className="text-xs text-gray-600 mb-1">Humidity</div>
                <div className="text-2xl font-bold text-blue-700">{inputs.humidity}%</div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-lg text-center">
                <div className="text-3xl mb-2">🧪</div>
                <div className="text-xs text-gray-600 mb-1">Soil pH</div>
                <div className="text-2xl font-bold text-purple-700">{inputs.soil_ph}</div>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg text-center">
                <div className="text-3xl mb-2">⭐</div>
                <div className="text-xs text-gray-600 mb-1">Soil Quality</div>
                <div className="text-2xl font-bold text-green-700">{inputs.soil_quality}/10</div>
              </div>
              <div className="bg-gradient-to-br from-rose-50 to-rose-100 p-4 rounded-lg text-center">
                <div className="text-3xl mb-2">🔴</div>
                <div className="text-xs text-gray-600 mb-1">Nitrogen</div>
                <div className="text-2xl font-bold text-rose-700">{inputs.nitrogen}</div>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-lg text-center">
                <div className="text-3xl mb-2">🟠</div>
                <div className="text-xs text-gray-600 mb-1">Phosphorus</div>
                <div className="text-2xl font-bold text-orange-700">{inputs.phosphorus}</div>
              </div>
              <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-4 rounded-lg text-center">
                <div className="text-3xl mb-2">🟣</div>
                <div className="text-xs text-gray-600 mb-1">Potassium</div>
                <div className="text-2xl font-bold text-pink-700">{inputs.potassium}</div>
              </div>
              <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-4 rounded-lg text-center">
                <div className="text-3xl mb-2">
                  {inputs.season === 'Summer' ? '☀️' :
                   inputs.season === 'Winter' ? '❄️' :
                   inputs.season === 'Monsoon' ? '🌧️' : '🍂'}
                </div>
                <div className="text-xs text-gray-600 mb-1">Season</div>
                <div className="text-lg font-bold text-amber-700">{inputs.season}</div>
              </div>
            </div>
          </motion.div>

          {/* CTA Section */}
          <div className="text-center mt-12">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/')}
                className="bg-gray-900 hover:bg-gray-800 text-white px-10 py-4 rounded-lg text-lg font-semibold shadow-xl transition-all"
              >
                Back to Home
              </motion.button>
              
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.6 }}
                whileHover={{ scale:  1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/model-info')}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-lg text-lg font-semibold shadow-xl transition-all"
              >
                Learn About Our Models
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default ResultsPage;