import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

function ModelInfoPage() {
  const navigate = useNavigate();
  const [modelData, setModelData] = useState(null);

  useEffect(() => {
    // Fetch model info from backend
    axios.get('http://127.0.0.1:5000/api/model-info')
      .then(res => setModelData(res.data))
      .catch(err => console.error(err));
  }, []);

  const models = [
    {
      name: 'Decision Tree',
      key: 'decision_tree',
      color: 'green',
      icon: '🌳',
      description: 'Uses entropy-based splitting to create clear decision paths',
      howItWorks: 'Builds a tree structure by splitting data based on feature values that maximize information gain',
      pros: ['High accuracy (89-95%)', 'Easy to interpret and visualize', 'Handles non-linear relationships', 'Shows feature importance'],
      cons: ['Can overfit on training data', 'Sensitive to small data variations', 'May create biased trees']
    },
    {
      name: 'Naive Bayes',
      key: 'naive_bayes',
      color: 'blue',
      icon: '🧠',
      description: 'Probabilistic classifier based on Bayes theorem',
      howItWorks: 'Calculates probability of each crop based on conditional independence of features',
      pros: ['Fast training and prediction', 'Works well with small datasets', 'Low computational cost', 'Good for probability estimates'],
      cons: ['Assumes feature independence (rarely true)', 'Lower accuracy on complex data', 'Sensitive to feature distribution']
    },
    {
      name: 'K-Nearest Neighbors',
      key: 'knn',
      color: 'purple',
      icon: '👥',
      description: 'Pattern recognition based on similarity to nearest neighbors',
      howItWorks: 'Classifies based on majority vote of k closest training samples in feature space',
      pros: ['No training phase required', 'Adapts well to new data', 'Good for multi-class problems', 'Intuitive approach'],
      cons: ['Slow prediction time', 'Sensitive to irrelevant features', 'Memory intensive', 'Requires optimal k value']
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <button
              onClick={() => navigate('/')}
              className="mb-6 text-white hover:text-indigo-100 font-semibold flex items-center gap-2"
            >
              ← Back to Home
            </button>
            <h1 className="text-4xl sm:text-5xl font-bold text-white text-center">
              Model Training & Comparison
            </h1>
            <p className="text-xl text-white/90 text-center mt-4">
              Deep dive into our machine learning models
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Training Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span>🎯</span> ML Pipeline & Training Summary
          </h2>
          
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-gray-900 mb-4">How the System Works</h3>
              <ol className="space-y-3 text-gray-700">
                <li className="flex gap-3">
                  <span className="font-bold text-indigo-600">1.</span>
                  <div>
                    <strong>Dataset Download:</strong> Crop yield data downloaded from Kaggle using kagglehub library (2014-2023 environmental factors)
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-indigo-600">2.</span>
                  <div>
                    <strong>Data Preprocessing:</strong> Date conversion → Month extraction → Season mapping (Winter/Summer/Monsoon/Autumn)
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-indigo-600">3.</span>
                  <div>
                    <strong>Feature Engineering:</strong> Label encoding for categorical variables (Crop, Soil, Season)
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-indigo-600">4.</span>
                  <div>
                    <strong>Normalization:</strong> StandardScaler applied to all numerical features for uniform scale
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-indigo-600">5.</span>
                  <div>
                    <strong>Train-Test Split:</strong> 80% training, 20% testing with stratification to maintain class distribution
                  </div>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-indigo-600">6.</span>
                  <div>
                    <strong>Model Training:</strong> Three algorithms trained - Decision Tree (entropy criterion), Naive Bayes (Gaussian), KNN (with GridSearchCV)
                  </div>
                </li>
              </ol>
            </div>

            {modelData && (
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h4 className="font-bold text-blue-900 mb-3">📌 Why These 3 Models?</h4>
                  <ul className="text-sm text-gray-700 space-y-2">
                    <li><strong>Decision Tree:</strong> Best for interpretability and feature importance</li>
                    <li><strong>Naive Bayes:</strong> Fast baseline model with probability estimates</li>
                    <li><strong>KNN:</strong> Non-parametric approach capturing local patterns</li>
                  </ul>
                </div>
                <div className="bg-green-50 p-6 rounded-lg">
                  <h4 className="font-bold text-green-900 mb-3">✅ Preprocessing Applied</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    {modelData.preprocessing_steps.map((step, i) => (
                      <li key={i}>• {step}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Dataset Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span>📊</span> Dataset Information
          </h2>
          
          {modelData ? (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                  <p className="text-sm text-gray-600 font-semibold mb-2">Total Records</p>
                  <p className="text-3xl font-bold text-blue-900">{modelData.dataset_info.total_records.toLocaleString()}</p>
                  <p className="text-xs text-gray-600 mt-1">Training samples</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                  <p className="text-sm text-gray-600 font-semibold mb-2">Input Features</p>
                  <p className="text-3xl font-bold text-green-900">{modelData.dataset_info.features}</p>
                  <p className="text-xs text-gray-600 mt-1">Environmental factors</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                  <p className="text-sm text-gray-600 font-semibold mb-2">Crop Types</p>
                  <p className="text-3xl font-bold text-purple-900">{modelData.dataset_info.crop_types}</p>
                  <p className="text-xs text-gray-600 mt-1">Different crops</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                  <p className="text-sm text-gray-600 font-semibold mb-2">Train/Test Split</p>
                  <p className="text-3xl font-bold text-orange-900">80/20</p>
                  <p className="text-xs text-gray-600 mt-1">Stratified split</p>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">📋 Dataset Structure</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Input Features (10):</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      {modelData.columns.features.map((feature, i) => (
                        <div key={i} className="bg-white px-3 py-2 rounded border border-gray-200">
                          <span className="font-mono text-indigo-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-3">Target Variable:</h4>
                    <div className="bg-green-100 px-4 py-3 rounded-lg border-2 border-green-300">
                      <span className="font-mono text-lg font-bold text-green-900">{modelData.columns.target}</span>
                      <p className="text-sm text-gray-600 mt-1">{modelData.dataset_info.crop_types} unique crop types</p>
                    </div>
                    <h4 className="font-semibold text-gray-800 mb-2 mt-4">Data Types:</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• <strong>Numerical:</strong> pH, Temp, Humidity, Wind, N, P, K, Quality</li>
                      <li>• <strong>Categorical:</strong> Soil Type, Season</li>
                    </ul>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-8">Loading dataset info...</div>
          )}
        </motion.div>

        {/* Feature Importance */}
        {modelData && modelData.feature_importance && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-8 mb-8"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span>🎯</span> Feature Importance Analysis
            </h2>
            <p className="text-gray-600 mb-6">
              Shows which factors matter most in crop selection (from Decision Tree model)
            </p>
            
            <div className="space-y-3">
              {modelData.feature_importance.map((item, index) => (
                <motion.div
                  key={item.feature}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-700 flex items-center gap-2">
                      <span className="text-lg">{index + 1}.</span>
                      {item.feature}
                    </span>
                    <span className="font-bold text-indigo-600">{item.importance}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${item.importance}%` }}
                      transition={{ delay: 0.4 + index * 0.05, duration: 0.6 }}
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-600"
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 bg-yellow-50 p-4 rounded-lg border border-yellow-200">
              <p className="text-sm text-gray-700">
                <strong>💡 Interpretation:</strong> Higher values indicate features that the Decision Tree model relies on most heavily for making predictions. 
                Top features have the greatest impact on crop recommendations.
              </p>
            </div>
          </motion.div>
        )}

        {/* Model Accuracy Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span>📈</span> Model Performance Comparison
          </h2>

          {modelData && (
            <>
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Accuracy Scores:</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {models.map((model) => (
                    <div key={model.key} className={`p-6 bg-gradient-to-br from-${model.color}-50 to-${model.color}-100 rounded-xl border-2 border-${model.color}-200`}>
                      <div className="text-4xl mb-2">{model.icon}</div>
                      <h4 className="font-bold text-gray-900 mb-2">{model.name}</h4>
                      <div className="text-4xl font-bold text-gray-900">{modelData.accuracies[model.key]}%</div>
                      <p className="text-sm text-gray-600 mt-2">Test Set Accuracy</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Comparison Table */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="px-6 py-4 text-left font-bold text-gray-900 border">Model</th>
                      <th className="px-6 py-4 text-center font-bold text-gray-900 border">Accuracy</th>
                      <th className="px-6 py-4 text-center font-bold text-gray-900 border">Training Time</th>
                      <th className="px-6 py-4 text-center font-bold text-gray-900 border">Hyperparameters</th>
                      <th className="px-6 py-4 text-center font-bold text-gray-900 border">Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="hover:bg-green-50 border">
                      <td className="px-6 py-4 font-semibold border">🌳 Decision Tree</td>
                      <td className="px-6 py-4 text-center font-bold text-green-600 border">{modelData.accuracies.decision_tree}%</td>
                      <td className="px-6 py-4 text-center border">~2 seconds</td>
                      <td className="px-6 py-4 text-center border text-sm">max_depth=8, criterion=entropy</td>
                      <td className="px-6 py-4 text-center border text-sm">Interpretability & Feature Importance</td>
                    </tr>
                    <tr className="hover:bg-blue-50 border">
                      <td className="px-6 py-4 font-semibold border">🧠 Naive Bayes</td>
                      <td className="px-6 py-4 text-center font-bold text-blue-600 border">{modelData.accuracies.naive_bayes}%</td>
                      <td className="px-6 py-4 text-center border">~0.5 seconds</td>
                      <td className="px-6 py-4 text-center border text-sm">Gaussian (default)</td>
                      <td className="px-6 py-4 text-center border text-sm">Speed & Probability Estimates</td>
                    </tr>
                    <tr className="hover:bg-purple-50 border">
                      <td className="px-6 py-4 font-semibold border">👥 K-NN</td>
                      <td className="px-6 py-4 text-center font-bold text-purple-600 border">{modelData.accuracies.knn}%</td>
                      <td className="px-6 py-4 text-center border">~15 seconds (CV)</td>
                      <td className="px-6 py-4 text-center border text-sm">n_neighbors={modelData.best_k}</td>
                      <td className="px-6 py-4 text-center border text-sm">Pattern Recognition</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
        </motion.div>

        {/* Why Results Differ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span>❓</span> Why Do Model Predictions Differ?
          </h2>

          <div className="space-y-6">
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg border-l-4 border-orange-500">
              <h3 className="font-bold text-lg text-gray-900 mb-3">🔍 Different Learning Approaches</h3>
              <div className="space-y-3 text-gray-700">
                <p><strong>Decision Tree:</strong> Learns hierarchical rules by splitting data based on feature thresholds. May focus on different feature combinations.</p>
                <p><strong>Naive Bayes:</strong> Calculates probabilities assuming features are independent. Works best when this assumption holds.</p>
                <p><strong>KNN:</strong> Compares input to k=5 nearest training examples. Sensitive to local data patterns and distance metrics.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h4 className="font-bold text-blue-900 mb-3">🎯 When Models Agree:</h4>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>✅ Clear, unambiguous patterns in input data</li>
                  <li>✅ Input matches common training examples</li>
                  <li>✅ Strong feature-crop relationships</li>
                  <li>✅ High confidence = More reliable prediction</li>
                </ul>
              </div>
              <div className="bg-red-50 p-6 rounded-lg">
                <h4 className="font-bold text-red-900 mb-3">⚠️ When Models Disagree:</h4>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li>⚠️ Input values at boundary conditions</li>
                  <li>⚠️ Multiple crops equally suitable</li>
                  <li>⚠️ Unusual feature combinations</li>
                  <li>⚠️ Consider all 3 predictions as alternatives</li>
                </ul>
              </div>
            </div>

            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <h4 className="font-bold text-green-900 mb-3">💡 How to Interpret Results:</h4>
              <ol className="text-sm text-gray-700 space-y-2 ml-4 list-decimal">
                <li><strong>All 3 models agree:</strong> Very high confidence - Strong recommendation</li>
                <li><strong>2 models agree:</strong> Good confidence - Recommended crop with alternative</li>
                <li><strong>All 3 differ:</strong> Consider soil/climate adjustments - Multiple options viable</li>
                <li><strong>Best practice:</strong> Use Decision Tree result (highest accuracy) as primary, others as alternatives</li>
              </ol>
            </div>
          </div>
        </motion.div>

        {/* Model Details Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Detailed Model Analysis</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {models.map((model, index) => (
              <motion.div
                key={model.key}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl shadow-lg p-6 border-t-4"
                style={{ borderColor: model.color === 'green' ? '#10b981' : model.color === 'blue' ? '#3b82f6' : '#a855f7' }}
              >
                <div className="text-4xl mb-4">{model.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{model.name}</h3>
                <p className="text-gray-600 mb-3 text-sm">{model.description}</p>
                
                <div className="bg-gray-50 p-3 rounded-lg mb-4">
                  <h4 className="font-semibold text-gray-800 text-sm mb-2">How it Works:</h4>
                  <p className="text-xs text-gray-600">{model.howItWorks}</p>
                </div>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-green-700 mb-2 text-sm">✓ Advantages:</h4>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {model.pros.map((pro, i) => <li key={i}>• {pro}</li>)}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-red-700 mb-2 text-sm">⚠ Limitations:</h4>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {model.cons.map((con, i) => <li key={i}>• {con}</li>)}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <div className="text-center mt-12">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/predict')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-lg text-lg font-semibold shadow-xl"
          >
            Try the Models Now →
          </motion.button>
        </div>
      </div>
    </div>
  );
}

export default ModelInfoPage;
