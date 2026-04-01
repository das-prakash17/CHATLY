import React, {  useEffect, useState } from 'react'
import { FaArrowLeftLong } from "react-icons/fa6";
import dp from '../assets/OIP.jpg'
import { useDispatch, useSelector } from 'react-redux';
import { setSelectUser } from '../redux/userSlice';
import { RiEmojiStickerLine } from "react-icons/ri";
import { FaImages } from "react-icons/fa6";
import { TbSend2 } from "react-icons/tb";
import EmojiPicker from 'emoji-picker-react';
import SenderMessage from './SenderMessage.jsx';
import ReceiverMessage from './ReceiverMessage.jsx';
import { useRef } from 'react';
import axios from 'axios';
import { setmessages } from '../redux/messageSlice.js';



const Chatbar = () => {
  let image=useRef();
  let[showEmoji,setShowEmoji]=useState(false);
  let[input,setInput]=useState("");
  let[frontendImage,setFrontendImage]=useState(null);
  let[backendImage,setBackendImage]=useState(null);
  let {selectuser,userdata,socket}=useSelector((state)=>state.user);
  let {messages}=useSelector((state)=>state.message);
  let dispatch=useDispatch();

  const onemojiClick=(emojiData)=>{
    setInput(prev=>prev+emojiData.emoji);
    setShowEmoji(false);
  }
  const handleImage=(e)=>{
    const file=e.target.files[0];
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  }

  const handlemessage=async (e)=>{
    e.preventDefault();
    if(!input && !backendImage){
      return;
    }
    try{
      let formdata=new FormData();
      formdata.append("message",input);
      if(backendImage){
        formdata.append("image",backendImage);
      }
     
      let res=await axios.post(`http://localhost:8000/send/${selectuser._id}`,formdata,{withCredentials: true});
      console.log(res.data);
       console.log("formdata");
      dispatch(setmessages([...messages,res.data.newMessage]));
        setInput("");
        setBackendImage(null);
        setFrontendImage(null);
      
    } catch (error) {
      console.error("Error submitting message:", error);

    }
  }

  useEffect(() => {
    socket?.on("receiveMessage", (mess)=>{
      dispatch(setmessages( [...messages, mess]));
    });

    return () => {
      socket?.off("receiveMessage");
    };
  }, [messages]);

  return (
    <div className={`h-[100vh] w-full lg:w-[70%] bg-gray-200 relative item-center justify-center lg:flex ${selectuser ? "flex" : "hidden"}`}>
      {selectuser &&  <div className='w-full h-[100vh] flex flex-col'>
        <div className='w-full h-[100px] bg-blue-400 rounded-b-[42px] shadow-gray-400 shadow-xl flex items-center justify-center p-4 gap-4'>
          <div onClick={()=>dispatch(setSelectUser(null))}><FaArrowLeftLong className='text-2xl text-white'/></div>
           <div className='w-full flex items-center cursor-pointer gap-4'>
                 <img src={selectuser?.image || dp} alt="User Avatar" className="w-12 h-12 rounded-full object-cover mt-2 shadow-lg shadow-gray-500" />
                 <h1 className=' text-2xl font-semibold text-white'>{selectuser?.name || "User"}</h1>
            </div>
        </div>
        <div className='w-full h-[650px] lg:h-[750px] p-2 overflow-auto'>
          {messages && messages.map((msg)=>(
            msg.sender===userdata?._id ?  <SenderMessage image={msg.image} message={msg.message}/> : <ReceiverMessage image={msg.image} message={msg.message}/>
          ))}
          <div className='absolute bottom-[110px] left-[25px]'>{showEmoji && <EmojiPicker onEmojiClick={onemojiClick}/>}</div>
        </div>
        </div>}
        {!selectuser && 
        <div className='flex flex-col items-center justify-center w-full h-full'>
          <h1 className='text-5xl font-semibold text-center mt-10'>Welcome to chatly</h1>
          <span className='text-2xl font-semibold text-center mt-2'>Chat friendly !</span>
        </div>
        }
       {selectuser &&  <div className='w-[95%] lg:w-[70%] h-[85px] fixed bottom-4 flex justify-center p-2 '>
          <form className='w-[90%]   bg-blue-400 h-full rounded-full flex items-center gap-4 p-3 relative' onSubmit={handlemessage}>
            <div className='text-3xl text-white cursor-pointer' onClick={()=>setShowEmoji(prev=>!prev)}><RiEmojiStickerLine /></div>
            <input type="file" className='hidden' accept='image/*' ref={image} onChange={handleImage}/>
           {frontendImage &&  <img src={frontendImage} alt="Preview" className='absolute bottom-[75px] right-0 w-40 h-40 rounded-xl object-cover mt-2 shadow-lg shadow-gray-500' />}
            <input type="text" placeholder='message...' className='w-full h-full outline-none  bg-transparent text-2xl text-white' value={input} onChange={(e)=>setInput(e.target.value)}/>
            <div className='text-3xl text-white cursor-pointer' onClick={()=>image.current.click()}><FaImages /></div>
            {(input || backendImage) && <button type='submit' className='text-3xl text-white cursor-pointer'><TbSend2 /></button>}
          </form>
        </div>}
    </div>
  )
}

export default Chatbar
