import React, { useContext } from 'react'
import './Navbars.css'
import { assets } from '../../assets/asset'
import { Link } from 'react-scroll'
import { useNavigate,useLocation } from 'react-router-dom'
import { StoreContext } from '../../Context/StoreContext'

const Navbars = ({ setshowlogin }) => {
  const navigate = useNavigate()
  const location = useLocation()

  const { cartItem } = useContext(StoreContext)

  const handleNavClick = (section)=>{
    if(location.pathname !== '/'){
      navigate(`/?scrollTo=${section}`);
    }else{
      const element = document.getElementById(section);
      if(element){
        element.scrollIntoView({behavior: 'smooth'})
      }
    }
  }

  return (
    <div className='navbars'>
      <div className='logo-image'>
        <img src={assets.logo} alt="" />
      </div>
      <ul className='navbar-middle'>
        <li className='nav-link' onClick={()=>navigate("/")}>Home</li>
        <li onClick={()=> handleNavClick('explore') }>Menu</li>
        <li onClick={()=>navigate("/how")}>How-it-works</li>
        <li onClick={()=>handleNavClick('join')} className='nav-link'>Join Us</li>
      </ul>
      <div className='navbars-right'>
        <p onClick={()=> navigate("/cart")} className='cart-link'>
          <span className='cartsItem-length'>{cartItem.length}</span>
          <img src={assets.basketicon} alt="" /></p>
        <div className='logi-button'>
          <button onClick={() => setshowlogin(true)}>Login</button>
        </div>
      </div>
    </div>
  )
}

export default Navbars
