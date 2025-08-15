import React, { useContext, useEffect, useState } from 'react'
import './FoodItem.css'
import { assets } from '../assets/asset'
import { StoreContext } from '../Context/StoreContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export const API_URL = import.meta.env.VITE_API_URL

const FoodItem = ({ id, name, price, description, image }) => {
  const { userData, addTocart } = useContext(StoreContext)
  const navigate = useNavigate()
  const [foods, setfoods] = useState([])
  const [message, setMessage] = useState("");

  const handleaddTocart = async (e) => {
    e.preventDefault()
    if (!userData) {
      setMessage("please first login")
      return
    }
    const token = localStorage.getItem('token', token);
    console.log(localStorage.getItem('token'));

    console.log("Token:", token);
    try {

      await axios.post(`${API_URL}/addtocart`, {

        foodId: id,
        name: name,
        price: price,
        quantity: 1
      }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      }
      )
      addTocart(id)
      navigate('/cart')

    }
    catch (error) {
      console.log("not allowed to add to cart")

    }
  }

  return (
    <div className='food-item'>
      <div className='food-image-container'>
        <img className='food-item-image' src={image} alt="" />
      </div>
      <div className='food-item-info'>
        <div className=''>
          <p>{name}</p>
          <img src={assets.ratingicon} className='rating-image' alt="" />
        </div>
        <p className='food-item-description'>{description}</p>
        <p className='food-item-price'>${price}</p>
        <button onClick={handleaddTocart} className='add-to-cart-button'>Add To Cart</button>
      </div>
    </div>
  )
}

export default FoodItem
