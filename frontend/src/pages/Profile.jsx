import React, { useRef, useState } from 'react'
import dp from '../assets/OIP.jpg'
import { FaArrowLeftLong } from "react-icons/fa6";
import { IoCameraOutline } from "react-icons/io5";
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setUserData } from '../redux/userSlice.js';
import axios from 'axios';

const Profile = () => {
  const image=useRef();
   const dispatch=useDispatch();
  let {userdata}=useSelector((state)=>state.user);
  let[name,setName]=useState(userdata?.name || "")
  let[frontendImage,setFrontendImage]=useState(userdata?.image || dp)
  let[backendImage,setBackendImage]=useState(null)
  let[saving,setSaving]=useState(false);
  const navigate=useNavigate()
 
  
  const handleImageChange=(e)=>{
    const file=e.target.files[0];
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  }

  const handleupdateprofile=async(e)=>{
    setSaving(true);
    e.preventDefault();
    try{
      let formdata=new FormData()
    formdata.append("name",name)
    if(backendImage){
      formdata.append("image",backendImage)
    }
      let res=await axios.put("http://localhost:8000/update",formdata,{withCredentials: true});
      console.log("1res",res);
      dispatch(setUserData(res.data));
      setSaving(false);
      navigate("/");
    }catch(err){
      setSaving(false);
      console.log(err);
    }
  }
  return (
    <div className='w-full h-screen bg-gray-100 flex flex-col items-center justify-center'>
      <div className='fixed left-6 top-6 cursor-pointer' onClick={()=>navigate("/")}><FaArrowLeftLong className='text-3xl'/></div>
      <input type="file" id='file' accept='image/*' ref={image} className='hidden' onChange={handleImageChange} />
      <div className='h-[180px] w-[180px] bg-white rounded-full shadow-xl border-4 border-blue-400 shadow-gray-400 overflow-hidden relative cursor-pointer' onClick={()=>{image.current.click()}} >
        <img src={frontendImage} alt="dp" className='w-full h-full object-cover'/>
        <div className='absolute bottom-4 right-2.5 text-2xl text-gray-800 p-2 rounded-full bg-blue-400'><IoCameraOutline /></div>
      </div>
      <form className='flex flex-col w-full items-center justify-center gap-2 mt-4' onSubmit={handleupdateprofile}>
        <input type="text" placeholder='Enter your name' className='outline-none h-[40px] w-[450px] border-3 border-blue-300 rounded-lg mt-[10px] px-[15px] shadow-xl shadow-gray-400' value={name} onChange={(e)=>setName(e.target.value)}/>
        <input type="email" readOnly className='outline-none h-[40px] w-[450px] border-3 border-blue-300 rounded-lg mt-[10px] px-[15px] shadow-xl shadow-gray-400' value={userdata?.email || ""}/>
        <input type="text" readOnly className='outline-none h-[40px] w-[450px] border-3 border-blue-300 rounded-lg mt-[10px] px-[15px] shadow-xl shadow-gray-400' value={userdata?.username || ""}/>
        
         <button type="submit" className='h-[40px] w-[10%] bg-blue-400 text-lg font-semibold rounded-lg mt-[20px] shadow-xl shadow-gray-400 hover:shadow-inner cursor-pointer'>{saving?"Saving...":"Save profile"}</button>
      </form>
        
       
    </div>
  )
}

export default Profile
