import { useState } from "react";
import { addMachine } from "../services/machineApi";

const AddMachine = ({ onAdd }) => {
  const [form, setForm] = useState({
    machineName: "",
    machineType: "",
    location: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addMachine({
        ...form,
        
      });

      setForm({
        machineName: "",
        machineType: "",
        location: ""
      });
      alert("Machine Added Successfully")
      onAdd();
    } catch (err) {
      alert("There is an error")
      console.error(err);
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md mb-4">
      <h2 className="text-lg font-semibold mb-3">Add Machine</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2">

        <input
          type="text"
          name="machineName"
          required
          placeholder="Machine Name"
          value={form.machineName}
          onChange={handleChange}
          className="p-2 border rounded"
        />

        <input
          type="text"
          name="machineType"
          required
          placeholder="Machine Type. Eg.. Heavy"
          value={form.machineType}
          onChange={handleChange}
          className="p-2 border rounded"
        />

        <input
          type="text"
          required
          name="location"
          placeholder="Location"
          value={form.location}
          onChange={handleChange}
          className="p-2 border rounded"
        />

        <button className="bg-blue-500 text-white py-2 rounded mt-2 hover:bg-blue-800">
          Add Machine
        </button>
      </form>
    </div>
  );
};

export default AddMachine;