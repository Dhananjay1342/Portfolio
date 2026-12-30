import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.jpg'
import AnchorLinkPkg from 'react-anchor-link-smooth-scroll'
const AnchorLink = AnchorLinkPkg.default || AnchorLinkPkg

const Hero = () => {
  return (
    <div id="home" className='hero'>
        <img src={profile_img} alt="" />
        <h1><span>I'm Dhananjay Prasad,</span> fontend deveoper based in India.</h1>
        <p>I am a frontend developer form Mumbai.</p>
        <div className="hero-action">
            <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink></div>
            <div className="hero-resume">My resume</div>
        </div>
    </div>
  )
}

export default Hero