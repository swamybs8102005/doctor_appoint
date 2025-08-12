import React, { createContext, useState, useEffect } from "react";
import { doctors } from "../assets/assets";
export const AppContext=createContext();
import axios from 'axios'
import {toast} from 'react-toastify'
const AppContextProvider=(props)=>{

    const currency='$';
  const [doctors,setDoctors]=useState([])
  const [token,setToken]=useState(localStorage.getItem('token') ? localStorage.getItem('token') : '');
  const [userData,setUserData]=useState(false)
  const backendUrl=import.meta.env.VITE_BACKEND_URL;
   
  const getDoctorsData=async ()=>{
        try
         {
            const {data}=await axios.get(backendUrl + '/api/doctor/list');
            if(data.success)
            {
                setDoctors(data.doctors);
            }
            else
            {
                toast.error(data.message)
            }
        } 
        catch (error)
         {
            toast.error(error.message);  
        }
    }

    const loadUserProfileData = async () => {
  try {
    const token = localStorage.getItem('token'); // or from state
    const { data } = await axios.get(backendUrl + '/api/user/get-profile',{headers:{token}});
    if(data.success)
    {
    setUserData(data.userData);
    }
    else
    {
        toast.error(data.message)
    }
  } catch (error) {
    console.error(error);
    toast.error(error.message)
  }
};

    useEffect(() => {
      getDoctorsData();
    }, []);
    useEffect(()=>{
        if(token)
        {
            loadUserProfileData();
        }
        else
        {
            setUserData(false);
        }
    },[token])
    const value={
      doctors,
      currency,
      backendUrl,
      getDoctorsData,
      token,setToken,
      userData,setUserData,
      loadUserProfileData
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}
export default AppContextProvider;