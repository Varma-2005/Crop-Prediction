import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function PredictionForm() {
  const navigate = useNavigate();
  const [options, setOptions] = useState({ soil_types: [], seasons: [] });
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    soil_ph: '',
    temperature: '',
    humidity: '',
    wind_speed: '',
    nitrogen: '',
    phosphorus: '',
    potassium: '',
    soil_quality: '',
    soil_type: '',
    season: ''
  });

  useEffect(() => {
    axios.get('http://127.0.0.1:5000/api/options')
      .then(res => setOptions(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await axios.post('http://127.0.0.1:5000/api/predict', formData);
      console.log('API Response:', response.data);  // Debug log
      console.log('Decision Tree Rules:', response.data.decision_tree_rules);  // Debug log
      
      navigate('/results', { 
        state: { 
          predictions: response.data.predictions, 
          inputs: formData,
          accuracies: response.data.accuracies,
          topCrops: response.data.top_crops,
          cropVotes: response.data.crop_votes,
          analysis: response.data.analysis,
          decisionTreeRules: response.data.decision_tree_rules
        } 
      });
    } catch (error) {
      console.error('Prediction Error:', error);  // Debug log
      alert('Error: ' + (error.response?.data?.error || 'Something went wrong'));
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent";

  return (
    <div className="min-h-screen py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <button
          onClick={() => navigate('/')}
          className="mb-6 text-green-600 hover:text-green-700 font-semibold"
        >
          ← Back to Home
        </button>

        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h1 className="text-3xl font-bold text-green-800 mb-6 text-center">
            Enter Field Parameters
          </h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Soil pH</label>
                <input type="number" step="0.1" name="soil_ph" value={formData.soil_ph} onChange={handleChange} required className={inputClass} placeholder="e.g., 6.5" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Temperature (°C)</label>
                <input type="number" step="0.1" name="temperature" value={formData.temperature} onChange={handleChange} required className={inputClass} placeholder="e.g., 25" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Humidity (%)</label>
                <input type="number" step="0.1" name="humidity" value={formData.humidity} onChange={handleChange} required className={inputClass} placeholder="e.g., 65" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Wind Speed (km/h)</label>
                <input type="number" step="0.1" name="wind_speed" value={formData.wind_speed} onChange={handleChange} required className={inputClass} placeholder="e.g., 12" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nitrogen (N)</label>
                <input type="number" step="0.1" name="nitrogen" value={formData.nitrogen} onChange={handleChange} required className={inputClass} placeholder="e.g., 40" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phosphorus (P)</label>
                <input type="number" step="0.1" name="phosphorus" value={formData.phosphorus} onChange={handleChange} required className={inputClass} placeholder="e.g., 30" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Potassium (K)</label>
                <input type="number" step="0.1" name="potassium" value={formData.potassium} onChange={handleChange} required className={inputClass} placeholder="e.g., 20" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Soil Quality</label>
                <input type="number" step="0.1" name="soil_quality" value={formData.soil_quality} onChange={handleChange} required className={inputClass} placeholder="e.g., 8" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Soil Type</label>
                <select name="soil_type" value={formData.soil_type} onChange={handleChange} required className={inputClass}>
                  <option value="">Select Soil Type</option>
                  {options.soil_types.map(type => <option key={type} value={type}>{type}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Season</label>
                <select name="season" value={formData.season} onChange={handleChange} required className={inputClass}>
                  <option value="">Select Season</option>
                  {options.seasons.map(season => <option key={season} value={season}>{season}</option>)}
                </select>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold text-lg shadow-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors"
            >
              {loading ? 'Predicting...' : 'Get Crop Recommendations'}
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

export default PredictionForm;
