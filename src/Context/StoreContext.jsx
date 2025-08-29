import { createContext, useState, useEffect } from "react";
import { API_URL } from "../FoodItem/FoodItem";
import axios from "axios";
export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItem, setcartItem] = useState([]);
  const [userData, setuserData] = useState(null);
  const [myadminData,setmyadmin]=useState(null)

  const addTocart = (FoodItem) => {
    setcartItem([...cartItem, FoodItem]);
  };

  const removefromcart = (id) => {
    setcartItem((prev) => prev.filter((item) => item._id !== id));
  };

  const getUserdata = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/getuser`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
        setuserData(data.userData); //here you are getting data from box called userData from backend 
        console.log("login successful")
    } catch (error) {
      console.error("Error details:", error);
    }
  };

const getAdmindata=async()=>{
  try {
    const {data}=await axios.get(`${API_URL}/getadmin`,{
      headers:{
        Authorization:`Bearer ${localStorage.getItem('token')}`
      }
    })
    setmyadmin(data.adminData)
    console.log("user gotten well")
  } catch (error) {
    console.log("failde to get admin",error)
  }
}
  useEffect(() => {
    getUserdata();
    getAdmindata()
  }, []);

  const ContextValue = {
    cartItem,
    addTocart,
    setcartItem,
    removefromcart,
    userData,       // ✅ Now available to other components
    getUserdata,
    getAdmindata,
    myadminData
  };

  return (
    <StoreContext.Provider value={ContextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
