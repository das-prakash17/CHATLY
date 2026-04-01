import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setOtherUsers } from "../redux/userSlice.js";
import axios from "axios";

export const useOtherUser = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchOtherUsers = async () => {
      try {
        const res = await axios.get("http://localhost:8000/getotheruser", { withCredentials: true });
        dispatch(setOtherUsers(res.data));
      } catch (err) {
        console.error("Error fetching other user data:", err);
      }
    };

    fetchOtherUsers();
  }, [dispatch]);
};