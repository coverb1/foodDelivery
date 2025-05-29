import {useContext } from 'react'
import './Carts.css'
import { assets,food_list } from '../assets/asset'
import { StoreContext } from '../Context/StoreContext'
import {X} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const Carts = ({}) => {
  const{cartItem,removefromcart}=useContext(StoreContext)
  const cartItemdetails=food_list.filter(item=>cartItem.includes(item._id))
  const navigate=useNavigate()
  let TotalPrice=0
  for (let i = 0; i < cartItemdetails.length; i++) {
    TotalPrice += cartItemdetails[i].price;
    
  }
  return (
    <div className='cart-container'>
   <div className='cart-head-titles'>
 <p>Item Name</p>
 <p>Price</p>
 <p>Remove</p>
 
 </div> 
  <br/>
  <hr/>
     
 {cartItemdetails.map((item,index)=>{
  const id=item._id
  return(
  <div key={index} className='cart-item'>
<p >{item.name}</p>
<p className='cart-price'>$:{item.price}</p>
<X size={20} color="black" cursor="pointer" onClick={()=>removefromcart(id)}/>
  </div>
  );
})}
<hr />
<div className='payment-container'>
<h1>Total Price</h1>
<p className='total-price-container'>Total price: <span>${TotalPrice.toFixed(2)}</span></p>
<button className='paycart-button' onClick={()=>navigate('/pay')}>Pay Now</button>
  </div>
  <div className='paymant-container'>
    <p>If you have promocode,Enter here</p>
    <input type="text" placeholder='Promocode'/>
    <button >
      Submit
    </button>
  </div>
  </div>
)
}
export default Carts
