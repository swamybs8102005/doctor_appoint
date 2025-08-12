import React, { useContext, useState } from 'react'
import { assets } from '../../assets/assets'
import { AdminContext } from '../../context/AdminContext';
import { toast } from 'react-toastify';
import axios from 'axios'
const AddDoctor = () => {
  const [docImg,setDocImg]=useState(null)
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [experience,setExperice]=useState('1 Year')
  const [fee,setFee]=useState('')
  const [about,setAbout]=useState('')
  const [speciality,setSpeciality]=useState('General physician');
  const [degree,setDegree]=useState('');
  const [address1,setAddress1]=useState('');
  const [address2,setAddress2]=useState('');
  const [education,setEducation]=useState('')
const {backendUrl,aToken}=useContext(AdminContext)

  // Function to reset all form fields
  const resetForm = () => {
    setDocImg(null)
    setName('')
    setEmail('')
    setPassword('')
    setExperice('1 Year')
    setFee('')
    setAbout('')
    setSpeciality('General physician')
    setDegree('')
    setAddress1('')
    setAddress2('')
    setEducation('')
  }
  const onSubmitHandler=async(e)=>{
    e.preventDefault();
    try
    {
      if(!docImg)
      {
        return toast.error('Select a image');
      }
       const formData=new FormData();
       formData.append('imageFile',docImg)
       formData.append('name',name)
       formData.append('email',email)
       formData.append('password',password)
       formData.append('experience',experience)
      formData.append('fee',Number(fee))
       formData.append('about',about)
       formData.append('speciality',speciality)
       formData.append('degree',degree)
       formData.append('address',JSON.stringify({line1:address1,line2:address2}))

      //  formData.forEach((value,key) => {
      //   console.log(`${key}:${value}`)
      //  });
       const {data}=await axios.post(backendUrl + '/api/admin/add-doctor',formData,{headers:{aToken}})
               if(data.success)
        {
         toast.success(data.message)
         resetForm() // Reset form fields after successful submission
        }
        else
        {
         toast.error(data.message)
        }

    }
    catch(error)
    {
       toast.error(error.message)
    }

  }
  return (
    <form onSubmit={onSubmitHandler} className="m-5 w-full">
  <p className="mb-4 text-2xl font-semibold text-gray-700">Add Doctor</p>

  <div className="bg-white px-8 py-8 border border-gray-300 rounded-lg shadow-md w-full max-w-4xl max-h-[80vh] overflow-y-auto">
    
    {/* Upload Section */}
    <div className="flex items-center gap-4 mb-8 text-gray-600">
      <label htmlFor="doc-image" className="cursor-pointer">
        <img
          className="w-20 h-20 bg-gray-100 border-2 border-dashed border-gray-300 rounded-full object-cover hover:bg-gray-200 transition"
          src={docImg ? URL.createObjectURL(docImg) : assets.upload_area}
          alt="upload-icon"
        />
      </label>
      <input onChange={(e)=>setDocImg(e.target.files[0])}  type="file" id="doc-image" hidden />
      <p className="text-sm">Upload Doctor <br /> Picture</p>
    </div>

    <div className="flex flex-col lg:flex-row gap-10 text-gray-700">
      
      {/* Left Column */}
      <div className="w-full lg:flex-1 flex flex-col gap-4">
        <div>
          <p className="font-medium">Doctor Name</p>
          <input onChange={(e)=>setName(e.target.value)} value={name} className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400" type="text" placeholder="Name" required />
        </div>

        <div>
          <p className="font-medium">Doctor Email</p>
          <input onChange={(e)=>setEmail(e.target.value)} value={email} className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400" type="email" placeholder="Email" required />
        </div>

        <div>
          <p className="font-medium">Doctor Password</p>
          <input onChange={(e)=>setPassword(e.target.value)} value={password} className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400" type="password" placeholder="Password" required />
        </div>

        <div>
          <p className="font-medium">Experience</p>
          <select onChange={(e)=>setExperice(e.target.value)} value={experience} className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400">
            <option value="1 Year">1 Year</option>
            <option value="2 Year">2 Year</option>
            <option value="3 Year">3 Year</option>
            <option value="4 Year">4 Year</option>
            <option value="5 Year">5 Year</option>
            <option value="6 Year">6 Year</option>
            <option value="7 Year">7 Year</option>
            <option value="8 Year">8 Year</option>
            <option value="9 Year">9 Year</option>
            <option value="10 Year">10 Year</option>
          </select>
        </div>

        <div>
          <p className="font-medium">Fee</p>
          <input onChange={(e)=>setFee(e.target.value)}  value={fee} className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400" type="text" placeholder="Fee" required />
        </div>
      </div>

      {/* Right Column */}
      <div className="w-full lg:flex-1 flex flex-col gap-4">
        <div>
          <p className="font-medium">Speciality</p>
          <select onChange={(e)=>setExperice(e.target.value)} value={experience} className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400">
            <option value="General physician">General physician</option>
            <option value="Gynecologist">Gynecologist</option>
            <option value="Dermatologist">Dermatologist</option>
            <option value="Pediatricians">Pediatricians</option>
            <option value="Neurologist">Neurologist</option>
            <option value="Gastroenterologist">Gastroenterologist</option>
          </select>
        </div>

        <div>
          <p className="font-medium">Education</p>
          <input onChange={(e)=>setDegree(e.target.value)} value={degree} className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400" type="text" placeholder="Education" required />
        </div>

        <div>
          <p className="font-medium">Address</p>
          <input onChange={(e)=>setAddress1(e.target.value)} value={address1} className="border border-gray-300 rounded px-3 py-2 w-full mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400" type="text" placeholder="Address 1" required />
          <input onChange={(e)=>setAddress2(e.target.value)} value={address2} className="border border-gray-300 rounded px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400" type="text" placeholder="Address 2" required />
        </div>
      </div>
    </div>

    {/* About Doctor */}
    <div className="mt-6">
      <p className="font-medium mb-1">About Doctor</p>
      <textarea type="submit" onChange={(e)=>setAbout(e.target.value)} value={about} className="w-full px-4 pt-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="About doctor" ></textarea>
    </div>

    {/* Submit Button */}
    <button type="submit" className="mt-6 bg-blue-500 hover:bg-blue-600 text-white font-medium px-6 py-2 rounded shadow-md transition-all cursor-pointer">
      Add Doctor
    </button>
  </div>
</form>

  )
}

export default AddDoctor
