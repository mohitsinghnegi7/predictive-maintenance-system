import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
    const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  // ✅ Get user from localStorage
  const user = localStorage.getItem("user");
  const firstLetter = user?.name?.charAt(0).toUpperCase() || "U";

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="bg-blue-600 text-white px-5 py-2 flex justify-between items-center">

      {/* LEFT SIDE */}
      <Link to={"/"} className="font-bold">
        <div>
          <h1 className="text-xl font-bold">
            🏭 Machine Monitoring System
          </h1>
          <p className="text-sm opacity-80">
            AI-based predictive maintenance dashboard
          </p>
        </div>
      </Link>

      {/* RIGHT SIDE */}
      <div className="flex items-center gap-6 relative">

        {/* ADD MACHINE BUTTON */}
        <Link to="/add-machine">
          <button className="bg-indigo-600 px-4 py-2 rounded hover:bg-indigo-700 transition">
            Add Machine
          </button>
        </Link>

        {/* USER AVATAR */}
        <div className="relative">
          <div
            onClick={() => setOpen(!open)}
            className="w-10 h-10 bg-white text-blue-600 rounded-full flex items-center justify-center font-bold cursor-pointer"
          >
            {firstLetter}
          </div>

          {/* DROPDOWN */}
          {open && (
            <div className="absolute right-0 mt-2 bg-white text-black rounded shadow-md w-32">
              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default Navbar
