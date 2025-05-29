import React from 'react'
import './Howitworks.css'
import { assets } from '../assets/asset'

const Howitworks = () => {
  return (
    <div className='how-it-works'>
<div className='how-title'>
<h2>How does it work?</h2>
<div className='how-text-container'>
    <div className='how-block'>
<img src={assets.cart} alt="" />
<h3>1. Place your order</h3>
<p>It's free to order, so save time tackling your 
to-do list at home, at work, or on the go. 
Ordering from Vuba Vuba is quick and easy. 
Simply browse our selection, add items to</p>
</div>

<div className='how-block'>
<img src={assets.ordertrack} alt="" />
<h3>2. Order Tracking</h3>
<p>Get your favorite food delivered in a flash. 
You’ll see when your rider’s picked up your
order, and be able to follow them along the 
way. You’ll get a notification when they’re 
nearby, too.</p>
</div>

<div className='how-block'>
<img src={assets.delivery} alt=""  style={{width:'80px',height:'auto'}}/>
   <h3>3. Delivery Timeframes</h3>
<p>Our team works diligently to ensure prompt order 
processing and delivery. The estimated delivery time frame
depends on your location. Typically, you can expect your 
order to arrive within 45 minutes. Please note that external 
factors such as unforeseen circumstances may 
affect delivery times</p>
</div>
</div>
<div className='location-container'>
<img src={assets.imigongo2} alt="" />
</div>
<div className='platform-download-container'>
    <div className='head-platform'>
        <h2>Download Our App</h2>
        <p>Order anything and track it in real time with the Vuba Vuba App.
Available on iOS and Android</p>
        </div>
        <div className='platform-download-container-store'>
<img src={assets.applestore} alt="" />
  <img src={assets.gugo} alt=""  style={{width:'150px'}}/>
  </div>
  </div>
</div>
    </div>
  )
}

export default Howitworks
