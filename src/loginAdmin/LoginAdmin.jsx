import React, { useContext, useEffect, useState } from 'react';
import './loginAdmin.css';
import { FaUser, FaLock } from "react-icons/fa";
import { assets } from '../assets/asset';
import axios from 'axios';
import { API_URL } from '../FoodItem/FoodItem';
import { StoreContext } from '../Context/StoreContext';

const LoginAdmin = ({ setisadmin }) => {
  const {getAdmindata}=useContext(StoreContext)
 useEffect(()=>{
   setisadmin(true);
 },[setisadmin])
  const [email, setemail] = useState("")
  const [password, setpassword] = useState("")

  const handlelogon = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post(`${API_URL}/loginadmin`, {
        email, password
      })
      localStorage.setItem("token",res.data.token)
      window.location.href = "http://localhost:5173"
      // getAdmindata()
      console.log(res)
      setemail("")
      setpassword("")
      
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="login-page">
      <div className="login-left">
        <img src={assets.amafu} alt="Login Illustration" />
      </div>
      <div className="login-right">
        <div className="logincontainer">
          <h2>Login Admin</h2>
          <div className="inputs-containers">
            <span className="icon"><FaUser /></span>
            <input type="Email" placeholder="Your Email" value={email} onChange={(e) => setemail(e.target.value)} />
          </div>
          <div className="inputs-containers">
            <span className="icon"><FaLock /></span>
            <input type="password" placeholder="Password" value={password} onChange={(e) => setpassword(e.target.value)} />
          </div>
          <div className="remember">
            <input type="checkbox" id="remember" />
            <label htmlFor="remember">Remember me</label>
          </div>

          <button className="login-btn" onClick={handlelogon}>Log in</button>
        </div>
      </div>
    </div>
  );
}

export default LoginAdmin;
