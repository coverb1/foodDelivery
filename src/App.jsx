import React, { useContext, useState } from 'react'
import Navbars from './components/Navbars/Navbars'
import Home from './pages/home/Home'
import HomeCards from './HomeCards/HomeCards'
import { Routes,Route} from 'react-router-dom'
import Menu from './Menu/Menu'
import Loginpop from './LoginPopUp/Loginpop'
import Carts from './Cart/Carts'
import { StoreContext } from './Context/StoreContext'
import Paynow from './Paynow/Paynow'
import Footer from './Footer/Footer'
import Howitworks from './Howitworks/Howitworks'
import Joinus from './Joinus/Joinus'
import LoginAdmin from './loginAdmin/LoginAdmin'


const App = () => {
  const[showlogin,setshowlogin]=useState(false)
  const [sendtocart, setsendtocart] = useState(null)
  const [isadmin,setisadmin]=useState(false)
  // const{cartItem,food_list}=useContext(StoreContext)
 const [islogin,setislogin]= useState(false)
 const [username,setusername]=useState("")
  return (
    <>
   {showlogin &&(
    <Loginpop
    setshowlogin={setshowlogin}/>
   )}
   {!isadmin&&< Navbars
   setshowlogin={setshowlogin}/> }

    <Routes>
      <Route path="/" element={<Home setsendtocart={setsendtocart}/>}/>
     <Route path='menu' element={<Menu/>}/>
     <Route path='cart' element={<Carts  sendtocart={sendtocart}/> }/> 
     <Route path='pay' element={<Paynow/>}/>
    <Route path='how' element={<Howitworks/>}/>
    <Route path='join' element={<Joinus setshowlogin={setshowlogin}/>}/>
    <Route path='loginadmin' element={<LoginAdmin setisadmin={setisadmin}/>}/>
    {/* <Route path='truelogg' element={<trueLoggin/>}/> */}
   
    </Routes> 
    {!isadmin&&<Footer/>}
    </>
  )
}

export default App

