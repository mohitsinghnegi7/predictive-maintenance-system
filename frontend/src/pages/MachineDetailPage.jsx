import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import SensorForm from '../component/SensorForm';
import PredictionHistory from '../component/PredictionHistory';
import { getMachineById } from '../services/machineApi';



const MachineDetailPage = () => {
    const { id } = useParams();

  const [machine, setMachine] = useState(null);

  const fetchMachine = async () => {
    try {
      const res = await getMachineById(id);
      setMachine(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMachine();
  }, [id]);
  return (
  <div className="min-h-screen bg-gray-100">

      <div className="p-6 space-y-6">

        {/* ✅ MACHINE DETAILS SECTION */}
        <div className="bg-white p-4 rounded-xl shadow-md">
          <h1 className="text-2xl font-bold mb-3">
            Machine Details
          </h1>

          {machine ? (
            <div className="space-y-1">
              <p><b>Name:</b> {machine.machineName}</p>
              <p><b>Type:</b> {machine.machineType}</p>
              <p><b>Location:</b> {machine.location}</p>
              
            </div>
          ) : (
            <p className="text-gray-500">Loading machine details...</p>
          )}
        </div>

        {/* SENSOR FORM */}
        <div className="bg-white p-4 rounded-xl shadow-md">
          <SensorForm machineId={id} />
        </div>

        {/* HISTORY */}
        <div className="bg-white p-4 rounded-xl shadow-md">
          <PredictionHistory machineId={id} />
        </div>

      </div>
    </div>
  )
}

export default MachineDetailPage
