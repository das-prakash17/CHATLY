import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setmessages } from "../redux/messageSlice.js";

export const useGetMessages = () => {
  const dispatch = useDispatch();
  const { selectuser } = useSelector((state) => state.user);

  useEffect(() => {
    if (!selectuser) return;

    const fetchMessages = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/messages/${selectuser._id}`, { withCredentials: true });
        dispatch(setmessages(res.data.conversation));
        console.log(res.data);
      } catch (err) {
        console.log("Error fetching messages:", err);
      }
    };

    fetchMessages();
  }, [selectuser, dispatch]);
};