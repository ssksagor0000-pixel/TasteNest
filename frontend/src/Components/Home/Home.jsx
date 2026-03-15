import React from 'react';
import './Home.css';
import home_image from '../../Assets/home_image.png';
import home2 from '../../Assets/home2.png';
import rs_bullets from '../../Assets/rs_bullets.png';
import Overlay_Border from '../../Assets/Overlay_Border.png';
import author from '../../Assets/author.png';
import Section from '../../Assets/Section.png';
import SVG_1 from '../../Assets/SVG_1.png';
import SVG_2 from '../../Assets/SVG_2.png';
import SVG_3 from '../../Assets/SVG_3.png';
import SVG_4 from '../../Assets/SVG_4.png';
import bbq_image from '../../Assets/bbq_image.png';
import S_bbq from '../../Assets/S_bbq.png';
import Reserve from '../../Assets/Reserve.png';
import Featured_dis from '../../Assets/Featured_dis.png';
import Button_slide_1 from '../../Assets/Button_slide_1.png';
import Button_slide_2 from '../../Assets/Button_slide_2.png';
import out_cos from '../../Assets/out_cos.png';
import display_chef from '../../Assets/display_chef.png';
import Best_App from '../../Assets/Best_App.png';
import Recent_img from '../../Assets/Recent_img.png';
import follow_camara from '../../Assets/follow_camara.png';









const Home = () => {
  return (
     <>
     {/* Home Section */}
    <div className="container" style={{backgroundImage: `url(${home_image})`,backgroundSize: "cover",backgroundPosition: "center",width: "100%",height: "89vh" }}
    >
      <div className="home-section">
        <img src={home2} alt="" />
      </div>

      <div className="home-flex">
        <img className='bullets' src={rs_bullets} alt="" />
        <img className='border' src={Overlay_Border} alt="" />
      </div>
     
    </div>


      {/* About The Food Restaurant */}
    <div className="about-the">
      <div className="">
        <p>About The Food Restaurant</p>
        <h1>New Ground with <br /> Dishes to be <br />Enjoyed</h1>
      </div>
      <div className="">
        <p>Nisl quam nestibulum ac quam nec odio eleme aucan ligula. Orci varius nat oque pena tibus et urient monte nascete ridiculus mus nellentesq um ac qu am nec odio rbine. Nisl quam nestibu aucan ligula.</p>
        <div className="f">
          <div className="">
            <img src={author} alt="" />
          </div>
          <div className="">
            <h2>Willimes James</h2>
            <span>Director and Chief Operations Officer</span>
          </div>
        </div>
      </div>
    </div>


      <div className="Section-div">
        <img src={Section} alt="" />
      </div>



      {/* Dessert Steak Coffee Burger */}
      <div className="dessert-flex">
        <div className="dessert">
        <img src={SVG_1} alt="" />
        <h2>Dessert</h2>
        </div>

        <div className="steak">
          <img src={SVG_2} alt="" />
          <h2>Steak</h2>
        </div>

        <div className="coffee">
          <img src={SVG_3} alt="" />
          <h2>Coffee</h2>
        </div>

        <div className="burger">
          <img src={SVG_4} alt="" />
          <h2>Burger</h2>
        </div>
      </div>



      {/* BBQ */}
      <div className="bbq-flex">
       <div className="bbq-image">
         <img src={bbq_image} alt="" />
       </div>


           <div className="title-conteinar">
          <h2>BBQ</h2>
       <div className="bbq-title">
           <h3>Sake BBQ sauce</h3>
           <h3 className="price">$9.00</h3>
         <p>radish, black sesame seeds, coriander</p>
       </div>



         <div className="bbq-title">
           <h3>BBQ baby back ribs</h3>
           <h3 className="price">$16.00</h3>
         <p>sticky Asian glaze, charred lime, chilli cashews</p>
       </div>



         <div className="bbq-title">
           <h3>Half smoked chicken</h3>
           <h3 className="price">$34.00</h3>
         <p>miso butter glaze, charred lime wedge, sake bbq</p>
       </div>



         <div className="bbq-title">
           <h3>Dusted chicken wings</h3>
           <h3 className="price">$40.00</h3>
         <p>tossed in Korean hot sauce, pickled radish</p>
       </div>
       </div>
      </div>


      {/* Discover Menu */}
      <div className="section-title">
        <h2>Discover Menu</h2>
       <hr />
      </div>

      <div className="S_bbq">
        <img src={S_bbq} alt="" />
      </div>



      <div className="reserve">
        <div className="reserve-table">
          <h1> Reserve <br /> <span>a Table</span></h1>
         <p> Discover our New Menu !</p>
        </div>


        <div className="input-section">
        <div className=" input-sec">
          <input type="text" placeholder='No of Guest' className='width-input'/>
          <input type="text" placeholder='Date'/>
          <input type="text" placeholder='Time'/>
        </div>

        <div className="input-sec">
           <input type="text" placeholder='Full Name' className='width-input' />
          <input type="number" placeholder='Phone No' className='width-input' />
        </div>
        <div className="botton-border">
          <button> Submit</button>
        </div>
        </div>
      </div>


       <div className="section-title">
        <h2>Featured Dishes</h2>
       <hr />
      </div>

      <div className="S_bbq">
        <img src={Featured_dis} alt="" />
      </div>

      <div className="Button_slide">
        <img src={Button_slide_1} alt="" />
        <img src={Button_slide_2} alt="" />
        <img src={Button_slide_2} alt="" />
        <img src={Button_slide_2} alt="" />
      </div>


       <div className="out_cos">
        <img src={out_cos} alt="" />
      </div>



       <div className="section-title">
        <h2>Meet Our Experts </h2>
       <hr />
      </div>

      <div className="display_chef">
        <img src={display_chef} alt="" />
      </div>


       <div className="Best_App">
        <img src={Best_App} alt="" />
      </div>


       <div className="section-title">
        <h2>Recent News </h2>
       <hr />
      </div>

        <div className="Recent_img">
        <img src={Recent_img} alt="" />
      </div>



      <div className="follow-content">
        <img src={follow_camara} alt="" />
        <h2>Follow @shawonetc3</h2>
        <p>Join our community to inspire your desires</p>
      </div>


   </>
  );
};

export default Home;