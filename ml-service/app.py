from flask import Flask, request, jsonify
import pickle
import pandas as pd

app = Flask(__name__)

model = pickle.load(open("model/model.pkl", "rb"))
FEATURES = pickle.load(open("model/features.pkl", "rb"))


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json

        required_fields = [
            "air_temperature",
            "process_temperature",
            "rotational_speed",
            "torque",
            "tool_wear",
            "type_L",
            "type_M"
        ]

        for field in required_fields:
            if field not in data:
                return jsonify({"error": f"Missing field: {field}"}), 400

        
        input_df = pd.DataFrame([{
            "Air temperature [K]": data["air_temperature"],
            "Process temperature [K]": data["process_temperature"],
            "Rotational speed [rpm]": data["rotational_speed"],
            "Torque [Nm]": data["torque"],
            "Tool wear [min]": data["tool_wear"],
            "Type_L": data["type_L"],
            "Type_M": data["type_M"]
        }])

        # Ensure correct feature order
        input_df = input_df[FEATURES]

        # Get probabilities
        proba = model.predict_proba(input_df)[0]

        # Class mapping safety
        classes = model.classes_
        proba_dict = dict(zip(classes, proba))

        # Extract failure probability safely
        failure_probability = proba_dict.get(1, 0.0)

        # Final prediction
        prediction = int(model.predict(input_df)[0])

        # Confidence = model certainty
        confidence = float(max(proba))

        # Optional: risk label (VERY useful for frontend)
        if failure_probability < 0.3:
            status = "Healthy"
        elif failure_probability < 0.6:
            status = "Warning"
        else:
            status = "Critical"

        return jsonify({
            "prediction": prediction,
            "failureProbability": round(failure_probability, 4),
            "confidence": round(confidence, 4),
            "status": status
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)