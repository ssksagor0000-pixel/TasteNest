import React from 'react'
import './Shop.css'
import shop_1 from '../../Assets/shop_1.png'
import shop_3 from '../../Assets/shop_3.png'
import shop_2 from '../../Assets/shop_2.png'
import shop_4 from '../../Assets/shop_4.png'
import shop_5 from '../../Assets/shop_5.png'
import shop_6 from '../../Assets/shop_6.png'
import shop_8 from '../../Assets/shop_8.png'
import shop_9 from '../../Assets/shop_9.png'
import Button_slide_1 from '../../Assets/Button_slide_1.png'
import Button_slide_2 from '../../Assets/Button_slide_2.png'
import shop_10 from '../../Assets/shop_10.png'
import shop_11 from '../../Assets/shop_11.png'
import shop_12 from '../../Assets/shop_12.png'
import shop_13 from '../../Assets/shop_13.png'
import shop_14 from '../../Assets/shop_14.png'
import shop_15 from '../../Assets/shop_15.png'
import shop_16 from '../../Assets/shop_16.png'
import follow_camara from '../../Assets/follow_camara.png'



const Shop = () => {
  return (
    <div className='shop-section'>
      <div 
        className="shop-home"
        style={{ backgroundImage: `url(${shop_1})` }}
      >
        <div className="home-design">
          <img src={shop_3} alt="" />
           <img src={shop_2} alt="" className='borger-image' />
        </div>

        <div className="home-botton">
          <img src={shop_4} alt="" className='botton' />
          <img src={shop_5} alt="" />
          <img src={shop_6} alt="" className='botton' />
        </div>
      </div>


      <div className="About-The">
        <span>About The Food Restaurant</span>
        <h1> Perfect Place For An Exceptional <br /> Experience</h1>
        <img src={shop_8} alt="" />
      </div>


       <div className="section-title">
        <h2>Choose a Category </h2>
       <hr />
       <img src={shop_9} alt="" />
      </div>

      <div className="dot-image">
        <img src={Button_slide_1} alt="" />
        <img src={Button_slide_2} alt="" />
        <img src={Button_slide_2} alt="" />
      </div>

      <div className="shop_10">
        <img src={shop_10} alt="" />

         <div className="section-title">
        <h2>Fast Food Menus </h2>
       <hr />
       <img src={shop_11} alt="" />
        <img src={shop_12} alt="" className='shop_12'/>
      </div>
     
      </div>

      <div className="shop_13">
        <span>PACKAGES</span>
        <h1>A Collection OF Unique <br /> Experiences</h1>
         <img src={shop_13} alt="" />
      </div>

       <div className="shop_14">
        <h1> A Complimentary Cocktail, Coffee, <br /> Ice-Tea For You.</h1>
        <span>Enjoy a Cosmopolitian or a non-alcoholic espresso martini.</span>
         <img src={shop_14} alt="" />

         <p>Booking Calling 24/7: <span> +12 345 67890</span></p>

          <img src={shop_15} alt="" className='shop_15'/>
      </div>


        <div className="follow-ravisThemes">
          <img src={follow_camara} alt="" />
          <h1>Follow BravisThemes</h1>
          <p> Join our community to inspire your desires</p>
          <img src={shop_16} alt="" className='shop_16'/>
        </div>





    </div>
  )
}

export default Shop