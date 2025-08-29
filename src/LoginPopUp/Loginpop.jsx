
import { useContext, useState } from 'react'
import './Loginpop.css'
import { assets } from '../assets/asset'
import axios from 'axios'
import { data, useNavigate } from 'react-router-dom'
import { StoreContext } from '../Context/StoreContext'
const Loginpop = ({ setshowlogin, setislogedin, }) => {

  const { getUserdata } = useContext(StoreContext)

  // const loginNavigate = useNavigate();
  const [name, setname] = useState("")
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")
  const [submit, setsubmit] = useState(false)
  const [message, setmessage] = useState("")
  

  const API_URL = import.meta.env.VITE_API_URL

  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    if (!email.includes('@')) {
      alert('invalid email')
      return
    }
    try {
      const loginresponce = await axios.post(`${API_URL}/login`, {
        email, password
      })
      localStorage.setItem('token', loginresponce.data.token)
      window.location.href = '/'
    } catch (error) {
      console.log('failed to login', error)
    }

  }

  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    if (!email.includes('@')) {
      alert('invalid Email')
      return
    }
    try {
      await axios.post(`${API_URL}/register`, {
        name, email, password
      })

      setsubmit(true)
      await getUserdata(); // Wait here too getUserdata() after register to 
      // immediately fetch the new user’s information and store it in context
      setcurrstate("Login")
      setemail("")
      setname("")
      setpassword("")
    } catch (error) {
      console.log('failed to register')
    }
  }
  const [currstate, setcurrstate] = useState("Login")
  return (
    <div className='login-popup'>
      <form className={`loginpop-container`}
        onSubmit={currstate === "Login" ? handleLoginSubmit : handleRegisterSubmit}
      >

        <div className='login-popup-title'>
          <p>{currstate}</p>
          <img onClick={() => setshowlogin(false)} src={assets.closeicon} alt="" />
        </div>
        <div className='login-popup-input'>
          {currstate === "Login" ? <></> : <input type="text" placeholder='Your name' required value={name} onChange={(e) => setname(e.target.value)} />}
          <input type="text" placeholder='Email' required value={email} onChange={(e) => setemail(e.target.value)} />
          <input type="password" placeholder='Password' required value={password} onChange={(e) => setpassword(e.target.value)} />
        </div>
        <button type='submit' value="send">
          {currstate === "Login" ? "Login" : "Create Account"}
          
        </button>
        {submit && (
          <p className='appriciation'>You have successfully registered on our website.</p>
        )}
        <div className='popup-conditions'>
          <input type="checkbox" />
          <p>I agree To the terms & Privacy Policy</p>
        </div>
        {currstate === "Login"
          ? <p>Create a new Account?<span onClick={() => setcurrstate("Sign Up")}>Click here</span></p>
          :
          <p>I have already Acoount? <span onClick={() => setcurrstate("Login")}>Click here</span></p>
        }
      </form>
    </div>
  )
}

export default Loginpop
