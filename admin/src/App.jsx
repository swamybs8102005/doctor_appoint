import React, { useCallback, useContext } from 'react'
import Login from './pages/Login'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AppContext } from './context/AppContext'
import { AdminContext } from './context/AdminContext'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { Route, Routes } from 'react-router-dom'
import AddDoctor from './pages/Admin/AddDoctor'
import DashBoard from './pages/Admin/DashBoard'
import AllAppointments from './pages/Admin/AllAppointments'
import DoctorList from './pages/Admin/DoctorList'
const App = () => {
  const adminContext = useContext(AdminContext);
  
  // Debug logging
  console.log('AdminContext value:', adminContext);
  
  // Check if context is properly loaded
  if (!adminContext) {
    console.error('AdminContext is undefined!');
    return <div>Loading...</div>;
  }
  
  const { aToken } = adminContext;
  
  console.log('aToken value:', aToken);
  
  return aToken ? (
    <div>
      <ToastContainer />
      <Navbar />
      <div className='flex items-start'>
        <Sidebar />
        <Routes>
          <Route path='/' element={<></>} />
          <Route path='admin-dashboard/' element={<DashBoard />} />
          <Route path='/all-appointment' element={<AllAppointments />} />
          <Route path='/add-doctor' element={<AddDoctor />} />
          <Route path='/doctor-list' element={<DoctorList />} />
        </Routes>
      </div>
    </div>
  ) : (
    <>
      <Login />
      <ToastContainer />
    </>
  )
}

export default App
