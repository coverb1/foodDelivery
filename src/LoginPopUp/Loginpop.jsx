
import { useState } from 'react'
import './Loginpop.css' 
import { assets } from '../assets/asset'

const Loginpop = ({setshowlogin}) => {
    const [currstate,setcurrstate]=useState("Login")
  return (
    <div className='login-popup'>
      <form className='loginpop-container'>
<div className='login-popup-title'>
<p>{currstate}</p>
<img onClick={()=>setshowlogin(false)} src={assets.closeicon} alt="" />
</div>
<div className='login-popup-input'>
  {currstate==="Login"?<></>: <input type="text" placeholder='Your name' required/>}
<input type="text" placeholder='Email' required />
<input type="password" placeholder='Password' required />
</div>
<button>{currstate==="Sign Up"?"Create Account":"Login"}</button>
<div className='popup-conditions'>
<input type="checkbox" />
<p>I agree To the terms & Privacy Policy</p>
</div>
{currstate==="Login"
?<p>Create a new Account?<span onClick={()=>setcurrstate("Sign Up")}>Click here</span></p>:
<p>I have already Acoount? <span onClick={()=>setcurrstate("Login")}>Click here</span></p>
}

      </form>
    </div>
  )
}

export default Loginpop
 