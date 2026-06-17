import { useEffect, useState } from "react";
import { getHistory } from "../services/sensorApi";
import PredictionChart from "./PredictionChart";

const PredictionHistory = ({ machineId, refreshTrigger }) => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    if (!machineId) return;

    const fetchHistory = async () => {
      try {
        const res = await getHistory(machineId);
        setHistory(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchHistory();
  }, [machineId, refreshTrigger]);

  return (
    <div className="bg-white p-4 rounded-xl shadow-md mt-4">
      <h2 className="text-lg font-semibold mb-3">
        Prediction History
      </h2>

      {history.length === 0 ? (
        <p>No history found</p>
      ) : (
        <>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th>Status</th>
                <th>Failure %</th>
                <th>Confidence</th>
                <th>Time</th>
              </tr>
            </thead>

            <tbody>
              {history.map((h) => {
                const isFailure = h.failureProbability >= 0.5;

                return (
                  <tr key={h.id} className="border-b">
                    <td>
                      {isFailure ? "Critical ⚠️" : "Normal ✅"}
                    </td>

                    <td>
                      {(h.failureProbability * 100).toFixed(2)}%
                    </td>

                    <td>
                      {(h.confidence * 100).toFixed(2)}%
                    </td>

                    <td>
                      {new Date(h.timestamp).toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {history.length > 0 && (
            <PredictionChart data={history} />
          )}
        </>
      )}
    </div>
  );
};

export default PredictionHistory;