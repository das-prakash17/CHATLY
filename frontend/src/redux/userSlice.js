import { createSlice } from "@reduxjs/toolkit";

const userSlice=createSlice({
    name:"user",
    initialState:{
        userdata:null,
        otherUsers:null,
        selectuser:null,
        socket:null,
        onlineusers:null,
        searchdata:null
    },
    reducers:{
        setUserData:(state,action)=>{
            state.userdata=action.payload;
        },
        setOtherUsers:(state,action)=>{
            state.otherUsers=action.payload;
        },
        setSelectUser:(state,action)=>{
            state.selectuser=action.payload;
        },
        setSocket:(state,action)=>{
            state.socket=action.payload;
        },
        setOnlineUsers:(state,action)=>{
            state.onlineusers=action.payload;
        },
        setSearchData:(state,action)=>{
            state.searchdata=action.payload;
        }
    }
    
});

export const {setUserData,setOtherUsers,setSelectUser,setSocket,setOnlineUsers,setSearchData}=userSlice.actions;
export default userSlice.reducer;