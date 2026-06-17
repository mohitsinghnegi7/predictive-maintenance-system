import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import pickle
from imblearn.over_sampling import SMOTE

data = pd.read_csv("../data/dataset.csv")

data = data.drop([
    "UDI", 
    "Product ID", 
    "TWF", "HDF", "PWF", "OSF", "RNF"
], axis=1)

data = pd.get_dummies(data, drop_first=True)

X = data.drop("Machine failure", axis=1)
y = data["Machine failure"]

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

print("Before SMOTE:", y_train.value_counts())
smote = SMOTE(random_state=42)
X_train, y_train = smote.fit_resample(X_train, y_train)
print("After SMOTE:", pd.Series(y_train).value_counts())
print("🌳 Training model...")

# Train model
model = RandomForestClassifier(n_estimators=100, random_state=42, class_weight="balanced_subsample")
model.fit(X_train, y_train)

print("📈 Evaluating model...")

# Predictions
y_pred = model.predict(X_test)

# Accuracy
accuracy = accuracy_score(y_test, y_pred)
print(f"✅ Accuracy: {accuracy:.4f}")

# Detailed report (IMPORTANT)
print("\n📊 Classification Report:")
print(classification_report(y_test, y_pred))

print("💾 Saving model and features...")

# Save model
with open("../model/model.pkl", "wb") as f:
    pickle.dump(model, f)

# Save feature columns (CRITICAL FIX)
with open("../model/features.pkl", "wb") as f:
    pickle.dump(list(X.columns), f)

print("\n📌 Feature Order Saved:")
print(list(X.columns))

print("\n🎉 Model trained and saved successfully!")