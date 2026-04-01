import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { IoIosSearch } from "react-icons/io";
import dp from "../assets/OIP.jpg"
import { RxCross2 } from "react-icons/rx";
import { BiLogOut } from "react-icons/bi";
import { setOtherUsers, setSearchData, setSelectUser, setUserData } from '../redux/userSlice.js';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Sidebar = () => {
    let navigate=useNavigate();
    let {userdata,otherUsers,onlineusers,searchdata,selectuser}=useSelector((state)=>state.user);
    let [search ,setSearch]=useState("false");
    let [input,setInput]=useState("");
    let dispatch=useDispatch();
    const handleLogout=async()=>{
        try{
           await axios.get("http://localhost:8000/logout",{withCredentials:true});
           dispatch(setUserData(null));
           dispatch(setOtherUsers(null));
           dispatch(setSearchData(null));
           navigate("/login");
        }catch(err){
            console.log(err);
        }
    }

    const handleSearch=async()=>{
      try{
        let res=await axios.get(`http://localhost:8000/search?query=${input}`,{withCredentials:true});
        dispatch(setSearchData(res.data));
        console.log(res.data);
      }catch(err){
        console.log(err);
      }
    }
    useEffect(()=>{
        if(input){
            handleSearch();
        }
    },[input])

  return (
    <div className={`h-[100vh] w-full lg:w-[30%] border-r-2 border-gray-300 relative lg:flex flex-col ${selectuser ? "hidden" : "flex"}`}>
      {input &&<div className='absolute bottom-0 h-[71%] w-full bg-white p-2 z-10 gap-3 flex flex-col'>{searchdata?.map((user) => (
         <div className='w-[95%] h-[60px] bg-white rounded-full shadow-lg shadow-gray-500 flex items-center justify-between px-4  cursor-pointer hover:bg-gray-400' onClick={()=>dispatch(setSelectUser(user))}>
          <div className='flex items-center gap-2'>
             <div className='relative'>
                <div className='h-13 w-13 rounded-full bg-white flex items-center justify-center font-semibold text-2xl text-gray-800 shadow-lg shadow-gray-500 cursor-pointer '>
                    <div className='w-full h-full flex items-center justify-between cursor-pointer'>
                      <img src={user?.image || dp} alt="User Avatar" className="w-full h-full rounded-full object-cover  shadow-lg shadow-gray-500" />
                    </div>
                </div>
                {onlineusers?.includes(user._id) && <span className='w-[13px] h-[13px] absolute bg-green-300 rounded-full right-[-1px] bottom-1'></span>}
                
                </div>
            <h1 className='font-semibold text-lg'>{user?.name}</h1>
          </div>
          <div className='w-3 h-3 bg-green-500 rounded-full'></div>
        </div>))}
      </div>}
        <div className='h-13 w-13 rounded-full bg-blue-400 flex items-center justify-center font-semibold text-2xl text-gray-800 shadow-lg shadow-gray-500 cursor-pointer absolute fixed bottom-2 left-2' onClick={handleLogout}>
            <BiLogOut />
        </div>
        <div className='w-full h-[270px] bg-blue-400 rounded-b-[70px] shadow-gray-400 shadow-xl flex flex-col justify-center p-2.5 gap-2'>
            <h1 className='  font font-semibold text-xl text-white'>Chatly</h1>
            <div className='w-full flex items-center justify-between cursor-pointer' onClick={()=>navigate("/profile")}>
                <h1 className=' text-2xl font-semibold'>Hii , {userdata?.name || "Guest"}</h1>
                <img src={userdata?.image || dp} alt="User Avatar" className="w-12 h-12 rounded-full object-cover mt-2 shadow-lg shadow-gray-500" />
            </div>
            {search && 
            <div className='w-full flex gap-2 overflow-y-auto'>
              <div className='h-13 w-13 rounded-full bg-white flex items-center justify-center font-semibold text-2xl text-gray-800 shadow-lg shadow-gray-500 cursor-pointer mt-5' onClick={()=>setSearch(false)}>
               <IoIosSearch/>
              </div>
              {otherUsers?.map((user)=>(
                onlineusers?.includes(user._id) && 
                <div className='relative' onClick={()=>dispatch(setSelectUser(user))}>
                <div className='h-13 w-13 rounded-full bg-white flex items-center justify-center font-semibold text-2xl text-gray-800 shadow-lg shadow-gray-500 cursor-pointer mt-5'>
                    <div className='w-full h-full flex items-center justify-between cursor-pointer'>
                      <img src={user?.image || dp} alt="User Avatar" className="w-full h-full rounded-full object-cover  shadow-lg shadow-gray-500" />
                    </div>
                </div>
                <span className='w-[13px] h-[13px] absolute bg-green-300 rounded-full right-[-1px] bottom-1'></span>
                </div>
              ))}
        
            </div>
            }
            {!search && <form className='mt-5 flex items-center w-full h-[55px] bg-white shadow-lg shadow-gray-500 rounded-full px-2' >
                  <IoIosSearch className='text-2xl'/>
                  <input type="text" placeholder='Search users....' className='outline-none ml-2 w-[80%]  text-black text-xl w-full h-full' onChange={(e)=>setInput(e.target.value)} value={input}/>
                  <div onClick={()=>setSearch(true)} className='cursor-pointer'>
                    <RxCross2 className='text-xl'/>
                  </div>
                </form>}

        </div>
        <div className='w-full h-[50vh] flex flex-col overflow-auto items-center mt-5 gap-3 '>
       { otherUsers?.map((user)=>(
        <div className='w-[95%] h-[60px] bg-white rounded-full shadow-lg shadow-gray-500 flex items-center justify-between px-4  cursor-pointer hover:bg-gray-400' onClick={()=>dispatch(setSelectUser(user))}>
          <div className='flex items-center gap-2'>
             <div className='relative'>
                <div className='h-13 w-13 rounded-full bg-white flex items-center justify-center font-semibold text-2xl text-gray-800 shadow-lg shadow-gray-500 cursor-pointer '>
                    <div className='w-full h-full flex items-center justify-between cursor-pointer'>
                      <img src={user?.image || dp} alt="User Avatar" className="w-full h-full rounded-full object-cover  shadow-lg shadow-gray-500" />
                    </div>
                </div>
                {onlineusers?.includes(user._id) && <span className='w-[13px] h-[13px] absolute bg-green-300 rounded-full right-[-1px] bottom-1'></span>}
                
                </div>
            <h1 className='font-semibold text-lg'>{user?.name}</h1>
          </div>
          <div className='w-3 h-3 bg-green-500 rounded-full'></div>
        </div>
       ))}
        </div>
    </div>
  )
}

export default Sidebar
