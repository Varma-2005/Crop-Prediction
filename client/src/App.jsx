import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PredictionForm from './pages/PredictionForm';
import ResultsPage from './pages/ResultsPage';
import ModelInfoPage from './pages/ModelInfoPage';
import './App.css'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/predict" element={<PredictionForm />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/model-info" element={<ModelInfoPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
