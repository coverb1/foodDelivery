import React, { useContext, useEffect, useState } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../Context/StoreContext'
import FoodItem from '../../FoodItem/FoodItem'
import axios from 'axios'
import { API_URL } from '../../FoodItem/FoodItem'

const FoodDisplay = ({ category, setsendtocart }) => {

  const [foods, setfoods] = useState([])

  useEffect(() => {
    const getfood = async () => {
      try {
        const response = await axios.get(`${API_URL}/getfood`)
        setfoods(response.data)
        console.log('food fetched successfully!', foods)
      } catch (error) {
        console.log('failed to fetchfood')
      }
    }
    getfood()
  }, [])
  useEffect(() => {
    if (foods.length > 0) {
      console.log('this is the foods:', foods)
    }
  })

  return (
    <div className='food-display'>
      <h2>Top Dishes</h2>
      <div className='food-display-list'>
        {foods.map((food) => (
          <div key={food._id}>
            <div className='food-item'>
              <div className='food-image-container'>
                <img
                  className='food-item-image'
                  src={`${API_URL}/uploads/${food.image}`}
                  alt={food.name}
                />
              </div>
              <div className='food-item-info'>
                <p>{food.name}</p>
                <img src='immage.png' className='rating-image' alt="" />
                <p className='food-item-description'>{food.description}</p>
                <p className='food-item-price'>${food.price}</p>
                <button
                  onClick={async () => {
                    try {
                      const res = await axios.post(`${API_URL}/addtocart`, {
                        foodId: food._id,
                        name: food.name,
                        price: food.price,
                        quantity: 1
                      }, {
                       headers:{
                        Authorization: `Bearer ${localStorage.getItem('token')}`
                       }
                      })
                      
                      console.log("item added", res.data)
                    } catch (error) {
                      console.log("failed to fetch", error)
                    }
                  }
                  }
                  className='add-to-cart-button' >Add To Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FoodDisplay
