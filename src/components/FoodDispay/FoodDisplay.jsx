import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../Context/StoreContext'
import FoodItem from '../../FoodItem/FoodItem'

const FoodDisplay = ({ category,setsendtocart}) => {

  const { food_list } = useContext(StoreContext)
  return (
    <div className='food-display'>
      <h2>Top Dishes</h2>
      <div className='food-display-list'>
        {food_list
          .filter(item => category === "All" || category === item.category)
          .map((item, index) => (
            <div
            key={index}
            onClick={()=>setsendtocart(item)}>
            <FoodItem
              key={index}
              id={item._id}
              name={item.name}
              description={item.description}
              Image={item.Image}
              price={item.price}
            />
            </div>
          ))}
      </div>
    </div>
  )
}

export default FoodDisplay
