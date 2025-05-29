import React from 'react'
import './HomeCards.css'
import { assets, cards_home} from '../assets/asset'
const HomeCards = () => {
  return (
    <div className='cards_home-container' id='cards_home-container'>
      <div className='cards_home'>
        {cards_home.map((card)=>{
            return(
<div className='cards_home-cards' key={card.id}>
<h1>{card.name}</h1>
<p>{card.paragraph1}</p>
<p>{card.paragraph2}</p>
<p>{card.paragraph3}</p>
</div>
            )
        })}
    </div>
    <div className='head-cards'>
        <img src={assets.dinnericon} alt="" />
        <img src={assets.cheficon} alt="" />
        <img src={assets.bestprice} alt="" />
    </div>
    </div>
  )
}

export default HomeCards
