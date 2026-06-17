import React from "react";
import { useNavigate } from "react-router-dom";

const MachineList = ({ machines, setSelectedMachine, selectedMachine }) => {
    const navigate = useNavigate()
  return (
    <div className="bg-white p-4 rounded-xl shadow-md">

      <h2 className="text-lg font-semibold mb-3">Your Machines</h2>

      {/* HEADER */}
      <div className="flex justify-between font-bold border-b pb-2 mb-2">
        <span className="w-1/3">Name</span>
        <span className="w-1/3">Type</span>
        <span className="w-1/3">Location</span>
      </div>

      {/* LIST */}
      <div className="max-h-80 overflow-y-auto">

        {machines?.length === 0 ? (
          <p className="text-gray-500">No machines found</p>
        ) : (
          machines.map((m) => (
            <div
              key={m.id}
              onClick={() => navigate(`/machine/${m.id}`)}
              className="flex justify-between items-center p-3 border rounded cursor-pointer hover:bg-gray-100"
            >
              {/* NAME */}
              <span className="w-1/3 font-semibold">
                {m?.machineName ?? "No Name"}
              </span>

              {/* TYPE */}
              <span className="w-1/3 text-gray-600">
                {m?.machineType ?? "N/A"}
              </span>

              {/* LOCATION */}
              <span className="w-1/3 text-gray-400">
                {m?.location ?? "N/A"}
              </span>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default MachineList;