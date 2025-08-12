import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext';

const Navbar = ({speciality}) => {
    const navigate=useNavigate();
    const [showMenu,setShowMenu]=useState(false);
    const {token,setToken}=useContext(AppContext)
    const logOut=()=>{
      setToken('');
      localStorage.removeItem('token');
      navigate('/login')
    }
  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-500'>
         <img onClick={()=>navigate('/')} className='w-44' src={assets.logo} about='' />
         <ul className='flex gap-4 items-center font-medium'>
              <NavLink to='/'>
                <li className='py-1'>Home</li>
                <hr className='hidden border-none outline-none h-0.5 bg-blue-500 w-3/5 m-auto'/>
              </NavLink>

              <NavLink to='/doctors'>
                <li className='py-1'>All Doctors</li>
                <hr className='hidden border-none outline-none h-0.5 bg-blue-500 w-3/5 m-auto'/>
              </NavLink>

              <NavLink to='/about'>
                <li className='py-1'>About</li>
                <hr className='hidden border-none outline-none h-0.5 bg-blue-500 w-3/5 m-auto'/>
              </NavLink>

              <NavLink to='/contact'>
                <li className='py-1'>Contact</li>
                <hr className='hidden border-none outline-none h-0.5 bg-blue-500 w-3/5 m-auto'/>
              </NavLink>
         </ul>
         <div className='flex items-center ml-5 gap-3'>
            {
                token ? <div className='flex items-center gap-2 cursor-pointer group relative'>
                      <img className='w-10 rounded-full' src={assets.profile_pic} alt=""/>
                       <img className='w-3 h-3' src={assets.dropdown_icon} alt=""/>

                       <div className='absolute right-0 top-0 z-10 pt-14 text-base font-medium text-gray-600 hidden group-hover:block'>
                        <div className='min-w-48 bg-stone-100 rounded-md flex flex-col gap-4 p-4'>
                            <p onClick={()=>navigate('/my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
                            <p onClick={()=>navigate('/my-appointments')} className='hover:text-black cursor-pointer'>My appointment</p>
                            <p onClick={logOut} className='hover:text-black cursor-pointer'>Logout</p>
                        </div>
                        
                        </div>
                </div>
                :
                <button onClick={()=>navigate('/login')} className='bg-blue-500 px-8 py-3 text-white rounded-full font-medium text-center cursor-pointer hidden md:block'>Create account</button>
               }
              <img
        onClick={() => setShowMenu(true)}
        className="w-6 md:hidden cursor-pointer"
        src={assets.menu_icon}
        alt="menu"
      />

      {/* Mobile menu */}
      <div
        className={`fixed top-0 right-0 h-full w-3/4 bg-white z-50 shadow-lg transform ${
          showMenu ? 'w-full' : 'translate-x-full'
        } transition-transform duration-300 ease-in-out md:hidden`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <img className="w-32" src={assets.logo} alt="Logo" />
          <img
            className="w-6 cursor-pointer"
            onClick={() => setShowMenu(false)}
            src={assets.cross_icon}
            alt="Close"
          />
        </div>

        <ul className="flex flex-col items-center mt-8 gap-6 text-lg text-purple-900 font-medium">
          <NavLink className='' onClick={() => setShowMenu(false)} to="/">
            Home
          </NavLink>
          <NavLink onClick={() => setShowMenu(false)} to="/doctors">
            All Doctors
          </NavLink>
          <NavLink onClick={() => setShowMenu(false)} to="/about">
            About
          </NavLink>
          <NavLink onClick={() => setShowMenu(false)} to="/contact">
            Contact
          </NavLink>
        </ul>
      </div>
    </div>
         </div>
         
    
  )
}

export default Navbar
