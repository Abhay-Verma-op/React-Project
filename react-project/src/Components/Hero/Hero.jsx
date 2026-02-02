import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'


const Hero = () => {
    return (
        <div className='hero'>
            <div className="hero-text container">
                <h1>We Ensure Better Education For a better world</h1>
                <p>Our Cutting-Edge Curriculum is designed to empower students with the knowledge ,skills,and experiences needed to excel in the dynamic field of education</p>
                <button className='btn'>Explore Now <img src={dark_arrow} alt="" /></button>
            </div>
        </div>
    )
}

export default Hero
