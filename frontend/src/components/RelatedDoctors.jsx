import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom';

const RelatedDoctors = ({docId,speciality}) => {
    const {doctors} =useContext(AppContext);
    const [relatedDoc,setRelatedDoc]=useState([]);
    const navigate=useNavigate();
    const fetchRelatedDoc=async ()=>{
              setRelatedDoc(doctors.filter(doc => doc.speciality===speciality && docId!==doc._id));
    }
    useEffect(()=>{
        fetchRelatedDoc();
    },[docId,doctors]);
    console.log(relatedDoc);
  return (
    <div className='mb-10 w-full'>
        <div className='w-full grid sm:grid-cols-2 grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-10 gap-y-6 px-3 sm:px-0'>
               {relatedDoc.map((item,index)=>(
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
  )
}

export default RelatedDoctors
