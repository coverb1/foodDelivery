import React from 'react'
import Changing from '../../changingphoto/Changing'
import './Home.css'
import { useState, useEffect } from 'react'
import Explore from '../../Exploremenu/Explore'
import HomeCards from '../../HomeCards/HomeCards'
import FoodDisplay from '../../components/FoodDispay/FoodDisplay'
import { Element } from 'react-scroll'
import Joinus from '../../Joinus/Joinus'

const Home = ({ setsendtocart }) => {

  const [category, setcategory] = useState("All")

  return (
    <div className='home-container'>
      <Changing />
      <Explore category={category} setcategory={setcategory} />
      <FoodDisplay category={category} setsendtocart={setsendtocart} />
      <HomeCards />
      <div id='how'>
        <div className='how-it-works-head'>
        <h1>How It Works</h1>
      </div>
      <div className='how-it-works'>
        <div className='how-it-works-paragraph'>
          <h2>1. Choose Your Items</h2>
          <p>Browse our wide range of food and products. Click on what you like to add it to your cart.</p>
        </div>
        <div className='how-it-works-paragraph'>
          <h2>2. Provide Delivery Details</h2>
          <p>Go to checkout, fill in your delivery address and any special instructions. </p>
        </div>

        <div className='how-it-works-paragraph'>
          <h2>3. Make Payment</h2>
          <p>Pay using cash on delivery, mobile money, or your card, and wait for your order at your door!</p>
        </div>
      </div>
      </div>
     <Joinus/>

    </div>
  )

}

export default Home
