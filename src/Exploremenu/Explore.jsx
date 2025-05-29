import './Explore.css'
import { menu_list } from '../assets/asset'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const Explore = ({ category, setcategory}) => {
  const location = useLocation()
  const handleCategory = (cate)=>{
    const lowerCasecategory = cate.toLowerCase()
    setcategory((prev)=> prev === lowerCasecategory ? "All" : lowerCasecategory)
  }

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
      <section className='explore-menu' id='explore'>
      <h1>Explore Our Menu</h1>
      <p>Choose From Our Menu</p>
      <div className='explore-menu-list'>
        {menu_list.map((item, index) => {
          return (
            <div onClick={() => handleCategory(item.menu_name)} key={index} className='explore-menu-list-item'>
              <img className={category === item.menu_name ? "Active" : ""} src={item.menu_image} alt=""/>
              <p>{item.menu_name}</p>

            </div>
          )
        })}
      </div>
    </section>  
    )
}

export default Explore
