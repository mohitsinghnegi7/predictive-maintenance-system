import { useState } from 'react'
import './App.css'
import Dashboard from './pages/Dashboard'
import { Navigate, Route, Routes } from 'react-router-dom'
import AddMachinePage from './pages/AddMachinePage'
import Navbar from './component/Navbar'
import MachineDetailPage from './pages/MachineDetailPage'
import Login from './pages/Login'
import Signup from './pages/Singup'



function App() {
  
  const isLoggedIn = localStorage.getItem("user");

  return (
 <div>
 
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
        path="/"
        element={
          isLoggedIn ? (
            <>
              <Navbar />
              <Dashboard />
            </>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/dashboard"
        element={
          isLoggedIn ? (
            <>
              <Navbar />
              <Dashboard />
            </>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/add-machine"
        element={
          isLoggedIn ? (
            <>
              <Navbar />
              <AddMachinePage />
            </>
          ) : (
            <Navigate to="/login" />
          )
        }
      />

      <Route
        path="/machine/:id"
        element={
          isLoggedIn ? (
            <>
              <Navbar />
              <MachineDetailPage />
            </>
          ) : (
            <Navigate to="/login" />
          )
        }
      />
      </Routes>
 </div>
  )
}

export default App
