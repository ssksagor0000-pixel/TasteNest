import React from 'react'
import './Blog.css'
import blog_1 from '../../Assets/blog_1.png'
import blog_2 from '../../Assets/blog_2.png'
import blog_3 from '../../Assets/blog_3.png'
import blog_4 from '../../Assets/blog_4.png'
import blog_5 from '../../Assets/blog_5.png'
import blog_6 from '../../Assets/blog_6.png'
import blog_7 from '../../Assets/blog_7.png'
import blog_8 from '../../Assets/blog_8.png'
import blog_9 from '../../Assets/blog_9.png'
import blog_10 from '../../Assets/blog_10.png'
import blog_11 from '../../Assets/blog_11.png'
import blog_12 from '../../Assets/blog_12.png'
import blog_13 from '../../Assets/blog_13.png'
import blog_14 from '../../Assets/blog_14.png'
import blog_15 from '../../Assets/blog_15.png'





const Blog = () => {
  return (
    <>
    <div className='blog-home'>
      <div className="home-conteinar">
        <img src={blog_1} alt="" className='blog_1' />      
      </div>

      <div className="banner-section">
         <img src={blog_2} alt=""  /> 

         <div className="blog-flex">
           <img src={blog_3} alt=""  />
            <img src={blog_4} alt="" className='blog_4' />
            <img src={blog_5} alt="" className='blog_5' />
             <img src={blog_6} alt="" className='blog_6' />

             <img src={blog_7} alt="" className='blog_7' />

              <img src={blog_8} alt="" className='blog_8' />

              <div className="blog-flex-2">
                 <img src={blog_9} alt="" className='blog_9' />

               <img src={blog_10} alt="" className='blog_10' />
              </div>

              <img src={blog_11} alt="" className='blog_11' />

              <img src={blog_12} alt="" className='blog_12' />

              

         </div>
      </div>

       </div>


      <div className="delibary-section">
                <div className="blog_15">
                  <p>Crispy, Every Bite Taste</p>
                <h1>30 Minutes Fast <br /> <span>Delivery</span> Challenge</h1>
                <button> <img src={blog_15} alt="" /> Order now</button>
                </div>

                <div className="blog_14">
                  <img src={blog_14} alt="" />
                </div>
              </div>

               <img src={blog_13} alt="" className='blog_13' />

     
   



        </>
  )
}

export default Blog
