# -------------------------------------------------------
# 🌾 CROP YIELD RECOMMENDATION MODEL TRAINING SCRIPT
# -------------------------------------------------------
import kagglehub
import pandas as pd
import numpy as np
import os
import pickle
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.tree import DecisionTreeClassifier
from sklearn.naive_bayes import GaussianNB
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score

# -------------------------------------------------------
# 1️⃣ DOWNLOAD DATASET
# -------------------------------------------------------
print("📦 Downloading dataset from KaggleHub...")
path = kagglehub.dataset_download("madhankumar789/crop-yield-and-environmental-factors-2014-2023")
print("✅ Dataset downloaded at:", path)

csv_path = os.path.join(path, "crop_yield_dataset.csv")
df = pd.read_csv(csv_path)

print("\n✅ Data Loaded Successfully!")
print("Dataset Shape:", df.shape)

# -------------------------------------------------------
# 2️⃣ DATA PREPROCESSING
# -------------------------------------------------------
df['Date'] = pd.to_datetime(df['Date'])
df['Month'] = df['Date'].dt.month

def month_to_season(m):
    if m in [12,1,2]: return 'Winter'
    elif m in [3,4,5]: return 'Summer'
    elif m in [6,7,8,9]: return 'Monsoon'
    else: return 'Autumn'

df['Season'] = df['Month'].apply(month_to_season)

# Label Encoding
le_crop = LabelEncoder()
le_soil = LabelEncoder()
le_season = LabelEncoder()

df['Crop_Label'] = le_crop.fit_transform(df['Crop_Type'])
df['Soil_Label'] = le_soil.fit_transform(df['Soil_Type'])
df['Season_Label'] = le_season.fit_transform(df['Season'])

# Drop unused columns
df = df.drop(['Date', 'Month', 'Season', 'Crop_Type', 'Soil_Type'], axis=1)

# Define X, y
X = df[['Soil_pH','Temperature','Humidity','Wind_Speed','N','P','K','Soil_Quality','Soil_Label','Season_Label']]
y = df['Crop_Label']

# Scale features
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42, stratify=y)

# -------------------------------------------------------
# 3️⃣ TRAIN MODELS
# -------------------------------------------------------
models = {}
accuracies = {}

# Decision Tree
dt = DecisionTreeClassifier(criterion='entropy', random_state=42, max_depth=8)
dt.fit(X_train, y_train)
models['DecisionTree'] = dt
dt_accuracy = round(accuracy_score(y_test, dt.predict(X_test)) * 100, 2)
accuracies['decision_tree'] = dt_accuracy
print("🌳 Decision Tree Accuracy:", dt_accuracy, "%")

# Naive Bayes
nb = GaussianNB()
nb.fit(X_train, y_train)
models['NaiveBayes'] = nb
nb_accuracy = round(accuracy_score(y_test, nb.predict(X_test)) * 100, 2)
accuracies['naive_bayes'] = nb_accuracy
print("🧠 Naive Bayes Accuracy:", nb_accuracy, "%")

# KNN
param_grid = {'n_neighbors': [3,5,7,9]}
grid = GridSearchCV(KNeighborsClassifier(), param_grid, cv=5)
grid.fit(X_train, y_train)
knn = grid.best_estimator_
models['KNN'] = knn
knn_accuracy = round(accuracy_score(y_test, knn.predict(X_test)) * 100, 2)
accuracies['knn'] = knn_accuracy
print("👥 KNN Accuracy:", knn_accuracy, "%")
print("Best k:", grid.best_params_['n_neighbors'])

# Save best k
best_k = grid.best_params_['n_neighbors']

# -------------------------------------------------------
# 4️⃣ EXPORT MODELS & ENCODERS
# -------------------------------------------------------
os.makedirs("models", exist_ok=True)

with open("models/scaler.pkl", "wb") as f:
    pickle.dump(scaler, f)
with open("models/label_crop.pkl", "wb") as f:
    pickle.dump(le_crop, f)
with open("models/label_soil.pkl", "wb") as f:
    pickle.dump(le_soil, f)
with open("models/label_season.pkl", "wb") as f:
    pickle.dump(le_season, f)

# Save accuracies
with open("models/accuracies.pkl", "wb") as f:
    pickle.dump(accuracies, f)

# Save all trained models
for name, model in models.items():
    pickle.dump(model, open(f"models/{name}.pkl", "wb"))

# Save best k
with open("models/best_k.pkl", "wb") as f:
    pickle.dump(best_k, f)

# Save dataset info
dataset_info = {
    'total_records': len(df),
    'features': len(X.columns),
    'crop_types': len(le_crop.classes_)
}
with open("models/dataset_info.pkl", "wb") as f:
    pickle.dump(dataset_info, f)

print("\n✅ All models and preprocessors saved in 'models/' folder.")
