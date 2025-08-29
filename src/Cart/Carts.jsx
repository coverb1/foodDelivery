import { useContext, useEffect, useState } from 'react'
import './Carts.css'
import { assets, food_list } from '../assets/asset'
import { StoreContext } from '../Context/StoreContext'
import { X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { API_URL } from '../FoodItem/FoodItem'
import { useRoutes } from 'react-router-dom'

const Carts = ({id,name,price,description,image}) => {
  const { cartItem, removefromcart,setcartItem } = useContext(StoreContext)
  // const router = useRoutes()
  // //Give me the current cart (cartItem) and the remove function (removefromcart) from the shared box

  // router.push('/home')
   useEffect(()=>{
    const getcartitem = async()=>{
      try {
        const responce = await axios.get(`${API_URL}/getcart`,{
          headers:{
            Authorization:`Bearer ${localStorage.getItem('token')}`
          }
        })
        setcartItem(responce.data.item)
        console.log("food gotten well",responce.data)
      } catch (error) {
        console.log("failed to get  food")
      }
    }
    getcartitem()
  },[setcartItem])
  const cartItemdetails = cartItem
  const navigate = useNavigate()
  let TotalPrice = 0
  for (let i = 0; i < (Array.isArray(cartItem)?cartItem.length:0);i++) {
    TotalPrice += cartItemdetails[i].price;
  }
  return (
    <div className='cart-container'>
      <div className='cart-head-titles'>
        <p>Item Name</p>
        <p>Price</p>
        <p>Remove</p>

      </div>
      <br />
      <hr />

    {Array.isArray(cartItem)&& cartItem.map((item,index)=>{
      const id = item._id

              return (
          <div key={index} className='cart-item'>
            <p >{item.name}</p>
            <p className='cart-price'>$:{item.price}</p>
            <X size={20} color="black" cursor="pointer"  onClick={async()=>{
              try {
                const res= await axios.delete(`${API_URL}/deleteItemCart/${item._id}`,{
                  headers:{
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                  }
                }) 
                
                console.log("item deleted well",res.data.item)
                setcartItem(prev => prev.filter(i => i._id !== item._id));
              } catch (error) {
                console.log("error to delete",error)
              }
            }} />
          </div>
        );
    })}
      <hr />
      <div className='payment-container'>
        <h1>Total Price</h1>
        <p className='total-price-container'>Total price: <span>${TotalPrice.toFixed(2)}</span></p>
        <button className='paycart-button' onClick={() => navigate('/pay')}>Pay Now</button>
      </div>
      <div className='paymant-container'>
        <p>If you have promocode,Enter here</p>
        <input type="text" placeholder='Promocode' />
        <button >
          Submit
        </button>
      </div>
    </div>
  )
}
export default Carts
