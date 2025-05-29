import React, { useContext } from 'react'
import './FoodItem.css'
import { assets } from '../assets/asset'
import { StoreContext } from '../Context/StoreContext'


const FoodItem = ({id,name,price,description,Image}) => {
  const{addTocart}=useContext(StoreContext)

  return (
    <div className='food-item'>
      <div className='food-image-container'>
      <img className='food-item-image' src={Image} alt="" />
      </div>
     <div className='food-item-info'>
<div className=''>
<p>{name}</p>
<img src={assets.ratingicon} className='rating-image' alt="" />
</div>
<p className='food-item-description'>{description}</p>
<p className='food-item-price'>${price}</p>

<button onClick={()=>addTocart(id)} className='add-to-cart-button'>Add To Cart</button>
     </div>
    </div>
  )
}

export default FoodItem
