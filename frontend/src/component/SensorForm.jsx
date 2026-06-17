import { useState } from "react";
import API from "../services/api";

function SensorForm({ machineId, onSuccess }) {
  const [form, setForm] = useState({
    airTemperature: "",
    processTemperature: "",
    rotationalSpeed: "",
    torque: "",
    toolWear: "",
    typeL: 0,
    typeM: 0,
    machineId: machineId
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setForm({
      airTemperature: "",
      processTemperature: "",
      rotationalSpeed: "",
      torque: "",
      toolWear: "",
      typeL: 0,
      typeM: 0,
      machineId: machineId
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/sensor-data", form);

      setResult(res.data);

      resetForm();

      if (onSuccess) onSuccess();

    } catch (err) {
      console.error(err);
    }
  };

  const isFailure = result?.failureProbability >= 0.5;

  return (
    <div>
      <h2 className="text-lg font-semibold mb-3">Sensor Input</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

        <input
          name="airTemperature"
          type="number"
          value={form.airTemperature}
          placeholder="Air Temperature"
          className="p-2 border rounded"
          onChange={handleChange}
          required
        />

        <input
          name="processTemperature"
          type="number"
          value={form.processTemperature}
          placeholder="Process Temperature"
          className="p-2 border rounded"
          onChange={handleChange}
          required
        />

        <input
          name="rotationalSpeed"
          type="number"
          value={form.rotationalSpeed}
          placeholder="Rotational Speed"
          className="p-2 border rounded"
          onChange={handleChange}
          required
        />

        <input
          name="torque"
          type="number"
          value={form.torque}
          placeholder="Torque"
          className="p-2 border rounded"
          onChange={handleChange}
          required
        />

        <input
          name="toolWear"
          type="number"
          value={form.toolWear}
          placeholder="Tool Wear"
          className="p-2 border rounded"
          onChange={handleChange}
          required
        />

        <input
          name="typeL"
          type="number"
          value={form.typeL}
          placeholder="Type L"
          className="p-2 border rounded"
          onChange={handleChange}
          required
        />

        <input
          name="typeM"
          type="number"
          value={form.typeM}
          placeholder="Type M"
          className="p-2 border rounded"
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          className="col-span-2 bg-blue-500 text-white p-2 rounded hover:bg-blue-700"
        >
          Predict
        </button>

      </form>

      {/* RESULT */}
      {result && (
        <div className="mt-4 p-3 border rounded bg-gray-50">
          <p>
            <b>Prediction:</b>{" "}
            {isFailure ? "Critical ⚠️" : "Normal ✅"}
          </p>

          <p>
            <b>Failure Probability:</b>{" "}
            {(result.failureProbability * 100).toFixed(2)}%
          </p>

          <p>
            <b>Confidence:</b>{" "}
            {(result.confidence * 100).toFixed(2)}%
          </p>
        </div>
      )}
    </div>
  );
}

export default SensorForm;