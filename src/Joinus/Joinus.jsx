import React from 'react'
import { useLocation } from 'react-router-dom'
import { useEffect } from 'react'

const Joinus = () => {
   useEffect(()=>{
     const params = new URLSearchParams(location.search)
     const section = params.get('scrollTo');
 
     if(section){
       const el = document.getElementById(section)
 
       if(el){
         el.scrollIntoView({behavior: 'smooth'})
       }
     }
   },[location])
  return (
    
    <section className='joinus-container' id='join'>
       <h1 className='join-us-head'>Join Us</h1>
      <div className='new-settle-container'>
        <input type="text" placeholder='Your name' />
        <input type="text" placeholder='Email' />
        <input type="text" placeholder='Tel number' />
        <textarea name="" placeholder='Message'></textarea>
        <button className='join-submit-btn'>Submit</button>
      </div>
    </section>
  )
}

export default Joinus
