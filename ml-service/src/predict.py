import pickle
import pandas as pd

# Load model and features
model = pickle.load(open("../model/model.pkl", "rb"))
FEATURES = pickle.load(open("../model/features.pkl", "rb"))

# Sample input
sample = pd.DataFrame([{
    "Air temperature [K]": 330,
    "Process temperature [K]": 350,
    "Rotational speed [rpm]": 3000,
    "Torque [Nm]": 100,
    "Tool wear [min]": 200,
    "Type_L": 0,
    "Type_M": 1
}])

# Ensure correct feature order
sample = sample[FEATURES]

prediction = model.predict(sample)[0]

# Safer confidence calculation
proba = model.predict_proba(sample)[0]
classes = model.classes_
print("Classes:", model.classes_)
print("Proba:", model.predict_proba(sample))
confidence = dict(zip(classes, proba))[1]

print("Prediction:", prediction)
print("Confidence:", confidence)