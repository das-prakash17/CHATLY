import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Profile from './pages/profile.jsx'
import { useCurrentUser } from './customHooks/getcurrentuser.jsx'
import { useOtherUser } from './customHooks/getotheruser.jsx'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import io from 'socket.io-client'
import { setOnlineUsers, setSocket } from './redux/userSlice.js'

const App = () => {
  const dispatch = useDispatch();
  const { userdata } = useSelector((state) => state.user);

  useCurrentUser();
  useOtherUser();

  useEffect(() => {
    if (!userdata) {
      return;
    }

    const socketio = io('http://localhost:8000', {
      query: { userId: userdata._id },
    });

    dispatch(setSocket(socketio));

    socketio.on('getonlineuser', (data) => {
      dispatch(setOnlineUsers(data));
    });

    return () => {
      socketio.disconnect();
      dispatch(setSocket(null));
    };
  }, [userdata, dispatch]);



  return (
    <div>
      <Routes>
        <Route path='/' element={userdata ? <Home /> : <Signup />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/profile' element={<Profile />} />
      </Routes>
    </div>
  )
}

export default App
