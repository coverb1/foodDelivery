import React, { useContext, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { API_URL } from '../FoodItem/FoodItem'
import LoginAdmin from '../loginAdmin/LoginAdmin'
import './joinus.css'
import { StoreContext } from '../Context/StoreContext'
const Joinus = ({setshowlogin}) => {
const {getAdmindata}=useContext(StoreContext)
  const navigate=useNavigate()
  const [name,setname]=useState("")
    const [email,setemail]=useState("")
    const [password,setpassword]=useState("")
   const [telephone, settelephone]=useState("")
   const [restourant,setRestourant]=useState("")
   const [busslocation, setlocation]=useState("")
   const [submited,setsubmited]=useState("")
  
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
   const handleSubmit=async(e)=>{
    e.preventDefault()
    try {
      const res =await axios.post(`${API_URL}/registAdmin`,{
    
        name,
        email,
        telephone,
        restourant,
        busslocation,
        password
      })
      console.log(res)
      setsubmited(true)
      getAdmindata()
      setname("")
      setemail("")
      setpassword("")
      settelephone("")
      setRestourant("")
      setlocation("")   
navigate("/loginadmin")
    } catch (error) {
      console.log("failed to log",error)
    }
    
   }

  return (
    
    <section className='joinus-container' id='join'>
       <h1 className='join-us-head'>Join Us</h1>
      <div className='new-settle-container'>
        <input type="text" placeholder='Your name'  required value={name} onChange={(e)=>setname(e.target.value)}/>
        <input type="email" placeholder='Email' required value={email} onChange={(e)=>setemail(e.target.value)}/>
        <input type="password"  placeholder='password' required value={password} onChange={(e)=>setpassword(e.target.value)}/>
        <input type="tel" placeholder='Tel number' required value={telephone} onChange={(e)=>settelephone(e.target.value)}/>
        <input type="text" placeholder='Restourant-name' required value={restourant} onChange={(e)=>setRestourant(e.target.value)} />
        <input type="text" placeholder='Location' required value={busslocation} onChange={(e)=>setlocation(e.target.value)}/>
        <button className='join-submit-btn'
       onClick={handleSubmit}
        >
          Submit</button>
          <button className='login-member-restourant' onClick={()=>navigate("/loginadmin")}>Login Admin</button>
      </div>
    </section>
  )
}

export default Joinus
