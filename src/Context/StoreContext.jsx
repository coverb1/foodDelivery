import { createContext,useState } from "react";
import { food_list } from "../assets/asset";

  export const StoreContext=createContext(null)

  const StoreContextProvider=(props)=>{
    const [cartItem,setcartItem]=useState([])


    const addTocart=(id)=>{
      setcartItem([...cartItem,id]);
    };

    const removefromcart=(id)=>{
      setcartItem((prev)=>{
      const index=prev.indexOf(id)
      if (index!==-1) {
        const updatecart=[...prev]
        updatecart.splice(index,1)
        return updatecart
      }
      return prev
      });
    }

const ContectValue={
food_list,
cartItem,
addTocart,
removefromcart
};
return(
    <StoreContext.Provider value={ContectValue}>
        {props.children}
    </StoreContext.Provider>
)
  }
  export default StoreContextProvider