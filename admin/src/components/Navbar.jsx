import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AdminContext } from '../context/AdminContext'

const Navbar = () => {
    const {aToken,setAToken}=useContext(AdminContext);
    const logOut=()=>{
        aToken && setAToken('');
        aToken && localStorage.removeItem('aToken');
    }
  return (
    <div className='flex items-center justify-between px-4 sm:px-10 py-3 border-b bg-bhite'>
        <div className='flex items-center font-medium gap-2'>
      <img className='w-36 cursor-pointer' src={assets.admin_logo} alt=""/>
      <p className='px-2.5 rounded-full  border border-gray-500'>{aToken ? 'Admin' :'Doctor'}</p>
      </div>
      <button onClick={logOut} className='bg-blue-500 px-8 py-2 text-white rounded-full cursor-pointer'>Logout</button>
    </div>
  )
}

export default Navbar
