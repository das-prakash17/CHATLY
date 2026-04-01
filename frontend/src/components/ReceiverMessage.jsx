import React, { useEffect, useRef } from 'react'
import dp from '../assets/OIP.jpg'
const ReceiverMessage = ({ image, message }) => {
   let scroll=useRef();
      useEffect(()=>{
        scroll.current?.scrollIntoView({ behavior: 'smooth' });
      },[message, image])
      const handleImagescroll=()=>{
         scroll.current?.scrollIntoView({ behavior: 'smooth' });
      }
  return (
     <div className='w-fit max-w-[150px] bg-blue-400 rounded-2xl rounded-tl-none px-2 py-1 text-2xl text-white shadow-lg shadow-gray-500 mt-4 relative' ref={scroll}>
        {image && <img src={image || dp} alt="User Avatar" className='rounded-xl' onLoad={handleImagescroll}/>}
        {message && <span> {message} </span>}
        </div>
  )
}

export default ReceiverMessage
