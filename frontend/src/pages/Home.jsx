import React from 'react'
import Sidebar from '../components/Sidebar';
import Chatbar from '../components/chatbar';
import { useGetMessages } from '../customHooks/getmessage.jsx';

const Home = () => {
  useGetMessages();
  return (
    <div className='w-full h-[100vh] bg-gray-100 flex items-center justify-center'>
    <Sidebar/>
    <Chatbar />
      
    </div>
  )
}

export default Home
