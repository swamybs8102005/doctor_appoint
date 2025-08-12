import React from 'react'
import { Route, Routes} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Doctors from './pages/Doctors'
import Contact from './pages/Contact'
import Myprofile from './pages/Myprofile'
import Login from './pages/Login'
import Myappointments from './pages/Myappointments'
import Navbar from './components/Navbar'
import Appointments from './pages/Appointments'
import {ToastContainer,toast} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
const App = () => {
  
  return (
    <div className='mx-4 sm:mx-[10%]'> 
    <ToastContainer/>
      <Navbar/>
        <Routes>
           <Route path='/' element={<Home/>}/>
           <Route path='/about' element={<About/>}/>
           <Route path='/contact' element={<Contact/>}/>
           <Route path='/doctors' element={<Doctors/>}/>
           <Route path='/doctors/:speciality' element={<Doctors/>}/>
           <Route path='/my-profile' element={<Myprofile/>}/>
           <Route path='/login/' element={<Login/>}/>
           <Route path='/my-appointments' element={<Myappointments/>}/>
           <Route path='/appointment/:docId' element={<Appointments/>}/>
        </Routes>
    </div>
  )
}

export default App
