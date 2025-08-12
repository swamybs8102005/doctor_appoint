import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { assets } from '../assets/assets';
import RelatedDoctors from '../components/RelatedDoctors';

const Appointments = () => {
    const {docId}=useParams();
    // console.log(docId);/
    const {doctors,currency}=useContext(AppContext);
    const daysOfWeek=['SUN','MON','TUE','WED','THU','FRI','SAT']
    const [docInfo,setDocInfo]=useState([]);
    const [docSlots,setDocSlots]=useState([]);
    const [slotIndex,setSlotIndex]=useState(0);
    const [slotTime,setSlotTime]=useState('');


    const fetchDocInfo=async ()=>{
         const doc=doctors.find(doc =>doc._id===docId);
         setDocInfo(doc);
        //  console.log(doc)
    }

    const getAvailableSlots = async () => {
    setDocSlots([]);

    let today = new Date();

    for (let i = 0; i < 7; i++) {
        let currentDate = new Date(today);
        currentDate.setDate(today.getDate() + i); // fix here

        let endTime = new Date(currentDate);
        endTime.setHours(21, 0, 0, 0);

        if (i === 0) {
            // if today
            if (currentDate.getHours() >= 10 && currentDate.getMinutes() > 30) {
                currentDate.setHours(currentDate.getHours() + 1);
                currentDate.setMinutes(0);
            } else {
                currentDate.setHours(10);
                currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
            }
        } else {
            currentDate.setHours(10);
            currentDate.setMinutes(0);
        }

        let timeSlots = [];
        while (currentDate < endTime) {
            timeSlots.push({
                datetime: new Date(currentDate),
                time: currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            });
            currentDate.setMinutes(currentDate.getMinutes() + 30);
        }

        setDocSlots(prev => [...prev, timeSlots]);
    }
}

     useEffect(()=>{
       getAvailableSlots();
    },[docInfo])
    useEffect(()=>
    {
      // console.log(docSlots);
    },[docSlots])
    useEffect(()=>{
          fetchDocInfo();
    },[doctors,docId])
   
  return docInfo && (
    <div>
          {/* doctor details */}
          <div className='flex flex-col sm:flex-row gap-4'>
               <div>
                   <img  className='bg-blue-500 rounded-lg w-full sm:max-w-72' src={docInfo.image} alt=""/>
               </div>
               <div className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0'>
                   <p className='flex gap-2 items-center text-2xl font-medium text-gray-900'>{docInfo.name}
                    <img className='w-5' src={assets.verified_icon} alt=""/>
                   </p>
                  <div className='flex items-center gap-2 text-sm mt-1 text0gray-600'>
                    <p>{docInfo.degree} - {docInfo.speciality}</p>
                    <button className='border px-2 py-1 text-xs rounded-full'>{docInfo.experience}</button>
                  </div>
                  <div >
                    <p className='flexitems-center text-sm font-medium mt-2 gap-2'>About
                        <img className='w-4' src={assets.info_icon} alt=""/>
                    </p>
                    <p className='text-sm text-gray-500 max-w-[700px] mt-1'>{docInfo.about}</p>
                    <p className='mt-5 font-medium'>
                        Appointment fee: <span>{currency} {docInfo.fees}</span>
                    </p>
                  </div>
               </div>
          </div>
          <div className='sm:ml-72 sm:pl-4 font-medium text-gray-700'>
                     <p>Booking slots</p>
                     <div className='flex gap-4 items-center w-full overflow-x-scroll mt-4'>
                           {docSlots.length && docSlots.map((item,index)=>(
                               <div className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex===index ? 'bg-blue-500 text-white' :'border border-gray-500'}`} key={index}>
                                    <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                                    <p>{item[0] && item[0].datetime.getDate()}</p>
                               </div>
                           ))}
                      </div>
                      <div className='flex gap-3 w-full overflow-x-scroll mt-3 items-center'>
                          {docSlots.length && docSlots[slotIndex].map((item,index)=>(
                           <p onClick={(()=>setSlotTime(item.time))} kye={index} className={`text-sm font-light   px-3 flex-shrink-0 py-2 rounded-full cursor-pointer ${item.time===slotTime ? 'bg-blue-500 text-white' : "text-gray-400 border border-gray-300"}`}>
                             {item.time.toLowerCase()}
                            </p>
                            
                          ))}
                      </div>
                      <button className='bg-blue-500 mt-5 mb-5 px-10 py-4 rounded-full text-white cursor-pointer'>Book an appointment</button>
               </div>

               {/* listing related doctors */}
               <RelatedDoctors docId={docInfo._id} speciality={docInfo.speciality}/>
    </div>
  )
}

export default Appointments
