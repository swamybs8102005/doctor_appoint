import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { AdminContext } from '../context/AdminContext';
import axios from 'axios'
import { toast } from 'react-toastify';
const Login = () => {
    const [state,setState]=useState('Admin');
    const {aToken,setAToken,backendUrl}=useContext(AdminContext);
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    
    const onSubmitHandler=async(e)=>{
         e.preventDefault();

         try 
         {
            if(state==='Admin')
            {
              const {data}=await axios.post(backendUrl + '/api/admin/login',{email,password})
              if(data.success)
              {
                toast.success('Login Successfull')
                localStorage.setItem('aToken',data.token)
                 setAToken(data.token);
              }
              else
              {
                toast.error(data.message)
              }
            }
            else
            {

            }
         } 
         catch (error) 
         {
            
         }
    }
  return (
    <form  onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center justify-center'>
        <div className='flex flex-col gap-3 items-start  p-8 min-w-[340px] sm:min-w-96 border border-gray-300 rounded-lg text-[#5E5E5E] text-sm shadow-2xl'>
            <p className='text-2xl text-center font-medium m-auto'><span className='text-center'>{state}</span> Login</p>
            <div className='w-full'>
                <p className='font-medium'>Email</p>
                <input onChange={(e)=>setEmail(e.target.value)} value={email} className='outline-none border border-gray-500 w-full mt-1 py-2 rounded-md' type="email" required/>
            </div>
            <div className='w-full'>
                <p className='font-medium'>password</p>
                <input  onChange={(e)=>setPassword(e.target.value)} value={password} className='outline-none border border-gray-500 w-full mt-1 py-2 rounded-md' type="password"required/>
            </div>
            <button className='bg-blue-500 w-full py-2 text-white font-medium rounded-md cursor-pointer hover:bg-blue-400'>Login</button>
            {
                state==='Admin' ?
                <p className=''>Doctor Login?<span className='cursor-pointer hover:underline hover:text-blue-500' onClick={()=>setState('Doctor')}> Click here</span></p>
                : <p>Admin Login?<span className='cursor-pointer hover:underline hover:text-blue-500' onClick={()=>setState('Admin')}> Click here</span></p>
            }
        </div>
    </form>
  )
}

export default Login
