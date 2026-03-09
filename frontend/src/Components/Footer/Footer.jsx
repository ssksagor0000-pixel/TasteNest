import React from 'react'
import './Footer.css';
import footer_sec from '../../Assets/footer_sec.png';
import footer_left from '../../Assets/footer_left.png';
import footer_right from '../../Assets/footer_right.png';




const Footer = () => {
  return (
    <div className='footer_section'>
      <img src={footer_left} alt="" className='footer_left' />

      <div className="main-footer">
        <img src={footer_sec} alt="" />
      </div>
      
      <img src={footer_right} alt="" className='footer_right' />
    </div>
  )
}

export default Footer
