import React from 'react'
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';

const Signup = () => {
    const navigate = useNavigate();
    const dispatch=useDispatch();
    let[username, setUsername]=useState("");
    let[email, setEmail]=useState("");
    let[password, setPassword]=useState("");
    let[loading, setLoading]=useState(false);
    let[showPassword, setShowPassword]=useState(false);

      
    const handlesignup = async(e)=>{
      
        e.preventDefault();
        setLoading(true);
        try{
            let res = await axios.post("http://localhost:8000/signup", {username, email, password},{withCredentials: true});
            console.log(res.data);
            setLoading(false);
            dispatch(setUserData(res.data));
            setUsername("");
            setEmail("");
            setPassword("");
            navigate("/profile");
        }catch(err){
            setLoading(false);
            console.log(err);
        }
    }
  return (
    <div className='w-full h-screen bg-gray-100 flex items-center justify-center'>
      <div className='w-[90%] max-w-[400px] h-[500px] bg-white rounded-xl shadow-lg flex flex-col'>
        <div className='w-full h-[170px] bg-blue-400 rounded-b-[70px] shadow-gray-400 shadow-xl flex items-center justify-center'>
            <h1 className='  font font-semibold text-2xl'>Welcome to <span className='text-white'>chatly</span></h1>
        </div>
        <form className='flex flex-col mt-[18px] p-2 items-center gap-2' onSubmit={handlesignup}>
            <input type="text" placeholder='Username' className='outline-none h-[40px] w-[90%] border-2 border-blue-300 rounded-lg px-[15px]' value={username} onChange={(e)=>setUsername(e.target.value)}/>
            <input type="email" placeholder='Email' className='outline-none h-[40px] w-[90%] border-2 border-blue-300 rounded-lg mt-[10px] px-[15px]' value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <div className='relative h-[40px] w-[90%]'>
                <input type={showPassword ? "text" : "password"} placeholder='Password' className='w-full h-full outline-none  border-2 border-blue-300 rounded-lg mt-[10px] px-[15px]' value={password} onChange={(e)=>setPassword(e.target.value)}/>
                <span className='absolute right-3 font-medium top-5 cursor-pointer' onClick={()=>setShowPassword(prev=>!prev)}>{showPassword ? "Hide" : "Show"}</span>
            </div>

            <button className='h-[40px] w-[30%] bg-blue-400 text-lg font-semibold rounded-lg mt-[20px]'>{loading ? "Loading..." : "Sign up"}</button>
            <p className='mt-[10px] text-sm'>Already have an account? <span className='text-blue-500 font-semibold text-md cursor-pointer' onClick={()=>{navigate("/login")}}>Login</span></p>
        </form>
      </div>
    </div>
  )
}

export default Signup
