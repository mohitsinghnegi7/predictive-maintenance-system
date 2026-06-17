import { useState,useEffect } from 'react';
import SensorForm from  '../component/SensorForm';
import Navbar from '../component/Navbar';
import AddMachine from '../component/AddMachine';
import { getMachines } from '../services/machineApi';
import MachineList from '../component/MachineList';
import PredictionHistory from '../component/PredictionHistory';

function Dashboard() {
 

  const [machines, setMachines] = useState([]);
  const [selectedMachine, setSelectedMachine] = useState(null);

  const fetchMachines = async () => {
    try {
      const res = await getMachines();
      console.log("MACHINES DATA 👉", res.data);
      setMachines(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMachines();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="p-6 space-y-6">

        {/* HEADER */}
        <h1 className="text-2xl font-bold text-center">
          Machine Monitoring Dashboard
        </h1>

        {/* MACHINE LIST */}
        <div className="bg-white p-4 rounded-xl shadow-md">
          <MachineList
            machines={machines}
            setSelectedMachine={setSelectedMachine}
            selectedMachine={selectedMachine}
          />
        </div>

        {/* MAIN CONTENT */}
        {selectedMachine ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* SENSOR FORM */}
            <div className="bg-white p-4 rounded-xl shadow-md">
              <h2 className="text-lg font-semibold mb-3">
                Sensor Input
              </h2>
              <SensorForm machineId={selectedMachine.id} />
            </div>

            {/* HISTORY */}
            <div className="bg-white p-4 rounded-xl shadow-md">
              <h2 className="text-lg font-semibold mb-3">
                Prediction History
              </h2>
              <PredictionHistory machineId={selectedMachine.id} />
            </div>

          </div>
        ) : (
          <div className="text-center bg-white p-6 rounded-xl shadow-md text-gray-500">
             Select a machine to view sensor data and predictions
          </div>
        )}

      </div>
    </div>
  );
}
export default Dashboard;