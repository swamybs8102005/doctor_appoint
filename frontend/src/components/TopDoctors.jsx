import React, { useContext } from 'react'
import { assets} from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext';

const TopDoctors = () => {
    const navigate=useNavigate();
    const {doctors}=useContext(AppContext);
  return (
    <div className='flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10'>
         <h1 className='text-3xl font-medium mb-1'>Top Doctors to Book</h1>
         <p className='sm:w-1/3 text-center text-sm'>Simply browse through our extensive list of trusted doctors.</p>
         <div className='w-full grid sm:grid-cols-2 grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-10 gap-y-6 px-3 sm:px-0'>
            {doctors.slice(0,10).map((item,index)=>(
             <div onClick={()=>navigate(`/doctors/${item._id}`)} className='border border-[#C9D8FF] rounded-lg flex flex-col overflow-hidden hover:translate-y-[-10px] transition-all duration-500 cursor-pointer'>
                <img className='w-full bg-[#EAEFFF]'  src={item.image} alt=""/>
                <div className='p-4'>
                <div className='flex  items-center gap-2'>
                    <p className='w-2 h-2 bg-green-500 rounded-full '></p>
                    <p className='text-green-500'>Available</p>
                </div>
                <p className='text-xl font-medium'>{item.name}</p>
                <p className='text-gray-600 text-xm'>{item.speciality}</p>
                </div>
             </div>
            ))}
         </div>
         <button onClick={()=>navigate('/doctors')} className='bg-blue-100 px-10 py-2.5 rounded-full mt-5 cursor-pointer hover:bg-blue-200'>more</button>
    </div>
  )
}

export default TopDoctors
