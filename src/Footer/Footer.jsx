import { assets } from '../assets/asset'
import './Footer.css'
const Footer = () => {
  return (
    <div className='footer-container'>
      <div className='left-footer'>
        <h1>Social Media</h1>
<img src={assets.facebook} alt="" />
<p>FaceBook</p>
<img src={assets.instagramlogo} alt="" />
<p>Instagram</p>
<img src={assets.linkedinlogo} alt="" />
<p>LinkedIn</p>
<img src={assets.tiktoklogo} alt="" />
<p>TikTok</p>
      </div>
      <div className='left-footer'>
        <h1>Contact Info</h1>
<img src={assets.telephone} alt="" />
<p>+250792038056</p>
<img src={assets.location} alt="" />
<p>Kigali</p>
<img src={assets.email} alt="" />
<p>MucyoBruce@gmail.com</p>
      </div>
      <div className='left-footer'>
<h1>User Links</h1>
<p>About Us</p>
<p>Order Delivery</p>
<p>Payment</p>
<p>Privacy Policy</p>
<p>Terms & Services</p>
      </div>
      <p className='last-word'>© 2020 - 2025. Ifunguro Africa LTD. All rights reserved.</p>
    </div>
  )
}

export default Footer
