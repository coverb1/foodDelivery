
import './Paynow.css'
const Paynow = () => {
  return (
      <div className='whole-container'>
   <form className='paynow-container'>
<div className='left-form'>
<p>Fill Payment Form</p>
<div className='multi-field'>
<input type="text"  placeholder='First-name' required/>
<input type="text"  placeholder='Last-name' required/>
</div>
<input type="text"  placeholder='Email address' required/>
<input type="text"  placeholder='Street' required/>

<div className='multi-field'>
<input type="text"  placeholder='City' required/>
<input type="text"  placeholder='District' required/>
</div>


<input type="text" placeholder='phone' required/>
</div>
   </form>
   <div className='order-now-button'>
   <button>
    Order Now
   </button>
   </div>
   </div>
  )
}

export default Paynow
