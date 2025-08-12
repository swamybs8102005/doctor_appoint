import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
       
    <div className=''>
         <p className='text-center text-3xl font-medium text-gray-800 mb-10'><span className='text-gray-500'>ABOUT</span> US</p>
         <div className='flex flex-col md:flex-row w-full gap-5 items-center justify-center '>
        <img className='w-full md:max-w-lg lg:w-sm' src={assets.about_image} alt=""/>
        <div className='flex flex-col gap-3 md:w-1/2'>
            <p>Welcome to Prescripto, your trusted partner in managing your healthcare needs conveniently and efficiently. At Prescripto, we understand the challenges individuals face when it comes to scheduling doctor appointments and managing their health records.</p>
            <p>Prescripto is committed to excellence in healthcare technology. We continuously strive to enhance our platform, integrating the latest advancements to improve user experience and deliver superior service. Whether you're booking your first appointment or managing ongoing care, Prescripto is here to support you every step of the way.</p>
            <b>Our Vision</b>
            <p>Our vision at Prescripto is to create a seamless healthcare experience for every user. We aim to bridge the gap between patients and healthcare providers, making it easier for you to access the care you need, when you need it.</p>
        </div>
       </div>
       <div className='flex flex-col mt-6'>
        <p className='text-3xl font-medium mt-5 text-center mb-5'>WHY CHOOSE US</p>
        <div className='mb-5 flex flex-col items-center md:flex-row'>
             <div className='border border-gray-500 cursor-pointer px-15 py-15 hover:bg-blue-400 text-white'>
                <p className='text-center text-gray-500 font-medium text-xl'>EFFICIENCY:</p>
                <p className='text-gray-500'>Streamlined appointment scheduling that fits into your busy lifestyle.</p>
             </div>
             <div className='border border-gray-500 hover:bg-blue-400 cursor-pointer px-15 py-15'>
                <p className='text-center text-xl font-medium'>EFFICIENCY:</p>
                <p>Streamlined appointment scheduling that fits into your busy lifestyle.</p>
             </div>
             <div className='border border-gray-500 hover:bg-blue-400 cursor-pointer px-15 py-15'>
                <p className='text-center text-xl font-medium'>EFFICIENCY:</p>
                <p>Streamlined appointment scheduling that fits into your busy lifestyle.</p>
             </div>
        </div>
        </div>
    </div>
  )
}

export default About
