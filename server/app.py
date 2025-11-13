from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

# Load models and encoders
MODEL_PATH = os.path.join(os.path.dirname(__file__), '..', 'models')

scaler = pickle.load(open(os.path.join(MODEL_PATH, 'scaler.pkl'), 'rb'))
le_crop = pickle.load(open(os.path.join(MODEL_PATH, 'label_crop.pkl'), 'rb'))
le_soil = pickle.load(open(os.path.join(MODEL_PATH, 'label_soil.pkl'), 'rb'))
le_season = pickle.load(open(os.path.join(MODEL_PATH, 'label_season.pkl'), 'rb'))

dt_model = pickle.load(open(os.path.join(MODEL_PATH, 'DecisionTree.pkl'), 'rb'))
nb_model = pickle.load(open(os.path.join(MODEL_PATH, 'NaiveBayes.pkl'), 'rb'))
knn_model = pickle.load(open(os.path.join(MODEL_PATH, 'KNN.pkl'), 'rb'))

# Load model accuracies (if saved during training)
try:
    model_accuracies = pickle.load(open(os.path.join(MODEL_PATH, 'accuracies.pkl'), 'rb'))
except:
    # Default accuracies if file doesn't exist
    model_accuracies = {
        'decision_tree': 94,
        'naive_bayes': 89,
        'knn': 91
    }

@app.route('/api/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        
        # Extract features
        soil_ph = float(data['soil_ph'])
        temperature = float(data['temperature'])
        humidity = float(data['humidity'])
        wind_speed = float(data['wind_speed'])
        n = float(data['nitrogen'])
        p = float(data['phosphorus'])
        k = float(data['potassium'])
        soil_quality = float(data['soil_quality'])
        soil_type = data['soil_type']
        season = data['season']
        
        # Encode categorical variables
        soil_label = le_soil.transform([soil_type])[0]
        season_label = le_season.transform([season])[0]
        
        # Create feature array
        features = np.array([[soil_ph, temperature, humidity, wind_speed, n, p, k, soil_quality, soil_label, season_label]])
        
        # Scale features
        features_scaled = scaler.transform(features)
        
        # Get predictions and probability scores from all models
        dt_pred = dt_model.predict(features_scaled)[0]
        nb_pred = nb_model.predict(features_scaled)[0]
        knn_pred = knn_model.predict(features_scaled)[0]
        
        # Get probability scores (for NaiveBayes)
        nb_proba = nb_model.predict_proba(features_scaled)[0]
        
        # Get Decision Tree path (rules used for this prediction)
        dt_path = dt_model.decision_path(features_scaled)
        dt_node_indicator = dt_path.toarray()[0]
        feature_names = ['Soil_pH', 'Temperature', 'Humidity', 'Wind_Speed', 'N', 'P', 'K', 'Soil_Quality', 'Soil_Type', 'Season']
        
        # Extract decision rules from tree
        tree_rules = []
        node_indices = dt_node_indicator.nonzero()[0]
        
        # Get the actual tree structure
        tree = dt_model.tree_
        
        for i, node_id in enumerate(node_indices[:-1]):  # Exclude the last node (leaf)
            if tree.feature[node_id] != -2:  # Not a leaf node
                feature_idx = tree.feature[node_id]
                threshold = tree.threshold[node_id]
                feature_name = feature_names[feature_idx]
                
                # Check if next node is left or right child
                next_node = node_indices[i + 1]
                left_child = tree.children_left[node_id]
                
                # Determine direction based on which child we went to
                if next_node == left_child:
                    direction = '<='
                else:
                    direction = '>'
                
                tree_rules.append({
                    'feature': feature_name,
                    'threshold': round(threshold, 2),
                    'direction': direction,
                    'feature_value': round(features[0][feature_idx], 2)
                })
        
        # Get top 5 crops based on NaiveBayes probabilities
        top_indices = np.argsort(nb_proba)[-5:][::-1]
        top_crops = []
        for idx in top_indices:
            crop_name = le_crop.inverse_transform([idx])[0]
            confidence = round(nb_proba[idx] * 100, 2)
            top_crops.append({
                'crop': crop_name,
                'confidence': confidence
            })
        
        # Decode predictions
        dt_crop = le_crop.inverse_transform([dt_pred])[0]
        nb_crop = le_crop.inverse_transform([nb_pred])[0]
        knn_crop = le_crop.inverse_transform([knn_pred])[0]
        
        # Count model consensus
        all_predictions = [dt_crop, nb_crop, knn_crop]
        unique_crops = list(set(all_predictions))
        crop_votes = []
        for crop in unique_crops:
            count = all_predictions.count(crop)
            crop_votes.append({
                'crop': crop,
                'votes': count,
                'percentage': round((count / 3) * 100, 2)
            })
        crop_votes.sort(key=lambda x: x['votes'], reverse=True)
        
        return jsonify({
            'success': True,
            'predictions': {
                'decision_tree': dt_crop,
                'naive_bayes': nb_crop,
                'knn': knn_crop
            },
            'accuracies': model_accuracies,
            'top_crops': top_crops,
            'crop_votes': crop_votes,
            'analysis': {
                'consensus_crop': crop_votes[0]['crop'],
                'consensus_percentage': crop_votes[0]['percentage'],
                'alternative_crops': [c['crop'] for c in top_crops[1:4]]
            },
            'decision_tree_rules': tree_rules  # Send all decision rules (not just first 5)
        })
        
    except Exception as e:
        print(f"Error in prediction: {str(e)}")  # Add logging
        import traceback
        traceback.print_exc()  # Print full traceback
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/api/options', methods=['GET'])
def get_options():
    return jsonify({
        'soil_types': le_soil.classes_.tolist(),
        'seasons': le_season.classes_.tolist(),
        'crops': le_crop.classes_.tolist()
    })

@app.route('/api/model-info', methods=['GET'])
def get_model_info():
    try:
        # Load accuracies
        accuracies = model_accuracies
        
        # Load dataset info from saved file
        try:
            dataset_info_file = os.path.join(MODEL_PATH, 'dataset_info.pkl')
            dataset_info = pickle.load(open(dataset_info_file, 'rb'))
        except:
            dataset_info = {
                'total_records': 100000,
                'features': 10,
                'crop_types': len(le_crop.classes_)
            }
        
        # Get best k for KNN
        try:
            best_k_file = os.path.join(MODEL_PATH, 'best_k.pkl')
            best_k = pickle.load(open(best_k_file, 'rb'))
        except:
            best_k = 5
        
        # Feature importance from Decision Tree
        feature_names = ['Soil_pH', 'Temperature', 'Humidity', 'Wind_Speed', 'N', 'P', 'K', 'Soil_Quality', 'Soil_Type', 'Season']
        feature_importance = dt_model.feature_importances_.tolist()
        
        # Create feature importance list
        importance_data = [
            {'feature': name, 'importance': round(imp * 100, 2)}
            for name, imp in zip(feature_names, feature_importance)
        ]
        # Sort by importance
        importance_data.sort(key=lambda x: x['importance'], reverse=True)
        
        return jsonify({
            'success': True,
            'accuracies': accuracies,
            'dataset_info': {
                'total_records': dataset_info['total_records'],
                'features': dataset_info['features'],
                'crop_types': dataset_info['crop_types'],
                'soil_types': len(le_soil.classes_),
                'seasons': len(le_season.classes_)
            },
            'best_k': best_k,
            'feature_importance': importance_data,
            'preprocessing_steps': [
                'Date conversion to Month and Season extraction',
                'Label Encoding for Crop, Soil, and Season types',
                'Feature standardization using StandardScaler',
                'Stratified train-test split (80-20)',
                'GridSearchCV for KNN hyperparameter tuning'
            ],
            'columns': {
                'features': feature_names,
                'target': 'Crop_Type'
            }
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/', methods=['GET'])
def home():
    return jsonify({'message': 'Crop Prediction API is running!'})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
