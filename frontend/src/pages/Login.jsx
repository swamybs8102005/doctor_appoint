import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext';
import axios from 'axios'
import {toast} from 'react-toastify'
import { useNavigate } from 'react-router-dom';
const Login = () => {
  const [state,setState]=useState('Login')
  const [email,setEmail]=useState('');
  const [name,setName]=useState('');
  const [password,setPassword]=useState('');
  const {backendUrl,token,setToken}=useContext(AppContext);
  const navigate=useNavigate()
  const handleSubmit=async (e)=>{
    e.preventDefault();
    try {
      if(state==='SignUp')
      {
         const {data}=await axios.post(backendUrl + '/api/user/register',{name,email,password})
         if(data.success)
         {
             setState('Login')
              toast.success('Register successfully')
             localStorage.setItem('token',data.token);
             setToken(data.token);
             setEmail('');
             setName('');
             setPassword('');
         }
         else
         {
          toast.error(data.message);
         }
        
      }
      else
      {
        const {data}=await axios.post(backendUrl + '/api/user/login',{email,password})
         if(data.success)
         {
             
             localStorage.setItem('token',data.token);
             setToken(data.token);
         }
         else
         {
          toast.error(data.message);
         }
      }
      
    } catch (error) {
        toast.error(error.message)
    }
  }

  useEffect(()=>{
     if(token)
     {
       navigate('/')
     }
  },[token])
  return (
    <form onSubmit={handleSubmit} className='flex flex-col items-center min-h-screen justify-center  px-4'>
        <div className='shadow-2xl p-8 w-full max-w-md bg-white rounded-lg'>
          <h1 className='text-center text-2xl font-medium text-gray-500 mb-2'>{state=== 'Login' ? "Login" : "Create Account"}</h1>
          <p className='text-sm text-center text-gray-500 mb-6'>Please {state==='Login' ? 'log in' :'sign up' } to book appointment</p>
           <div  className='flex flex-col gap-4'>
                {state==='SignUp' &&
                 <label className='flex flex-col text-sm text-gray-700'>Full Name
               <input onChange={(e)=>setName(e.target.value)} value={name} type='text' className='mt-1 p-2 border border-gray-400 rounded outline-none' required/>
               </label> }
              

                <label className='flex flex-col text-sm text-gray-700'>Email
               <input onChange={(e)=>setEmail(e.target.value)} value={email}  className='mt-1 p-2 border border-gray-400 rounded outline-none' type='email' required/>
               </label>

                <label className='flex flex-col text-sm text-gray-700'>Password
               <input onChange={(e)=>setPassword(e.target.value)} value={password}  className='mt-1 p-2 border border-gray-400 rounded outline-none' type='password' required/>
               </label>
              <button type="submit" className='bg-blue-500 py-2 rounded-lg text-white cursor-pointer hover:bg-blue-400'>{state==='Login' ? "Login" : "Create Account"}</button>
           </div>

           <p className="text-sm text-center mt-4">
          {state === 'Login' ? "Don't have an account?" : 'Already have an account?'}{' '}
          <span
            className="text-blue-600 cursor-pointer hover:underline"
            onClick={() => setState(state === 'Login' ? 'SignUp' : 'Login')}
          >
            {state === 'Login' ? 'SignUp' : 'Login'}
          </span>
        </p>
        </div>
    </form>
  )
}

export default Login
