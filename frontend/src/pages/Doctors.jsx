import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext';

const Doctors = () => {
    const {speciality}=useParams();
    const {doctors, getDoctorsData}=useContext(AppContext);
    const [filterDoc,setFilterDoc]=useState([])
     const navigate=useNavigate();
    
    console.log('Doctors component - doctors from context:', doctors);
    console.log('Doctors component - filterDoc:', filterDoc);
    const applyFilter=()=>{
        if(speciality)
        {
            setFilterDoc(doctors.filter(doc =>doc.speciality===speciality))
        }
        else
        {
            setFilterDoc(doctors);
        }
    }
    useEffect(()=>{
       applyFilter();
    },[doctors,speciality])
  return (
    <div className=''>
        <p className='text-gray-600'>Browse through the doctors specialist.</p>
        <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
            <div className='flex flex-col text-sm gap-4 text-gray-600'>
                <p onClick={()=>speciality==='General physician' ? navigate('/doctors') : navigate('/doctors/General physician')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="General physician" ? "bg-indigo-100 text-black": ""}`}>General physician</p>
                <p onClick={()=>speciality==='Gynecologist' ? navigate('/doctors') : navigate('/doctors/Gynecologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Gynecologist" ? "bg-indigo-100 text-black": ""}`}>Gynecologist</p>
                <p onClick={()=>speciality==='Dermatologist' ? navigate('/doctors') : navigate('/doctors/Dermatologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Dermatologist" ? "bg-indigo-100 text-black": ""}`}>Dermatologist</p>
                <p onClick={()=>speciality==='Pediatricians' ? navigate('/doctors') : navigate('/doctors/Pediatricians')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Pediatricians" ? "bg-indigo-100 text-black": ""}`}>Pediatricians</p>
                <p onClick={()=>speciality==='Neurologist' ? navigate('/doctors') : navigate('/doctors/Neurologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Neurologist" ? "bg-indigo-100 text-black": ""}`}>Neurologist</p>
                <p onClick={()=>speciality==='Gastroenterologist' ? navigate('/doctors') : navigate('/doctors/Gastroenterologist')} className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300 rounded transition-all cursor-pointer ${speciality==="Gastroenterologist" ? "bg-indigo-100 text-black": ""}`}>Gastroenterologist</p>
            </div>
            <div className='w-full grid sm:grid-cols-2 grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-10 gap-y-6 px-3 sm:px-0'>
               {filterDoc.map((item,index)=>(
             <div key={index} onClick={()=>navigate(`/appointment/${item._id}`)} className='border border-[#C9D8FF] rounded-lg flex flex-col overflow-hidden hover:translate-y-[-10px] transition-all duration-500 cursor-pointer'>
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
        </div>
    </div>
  )
}

export default Doctors
