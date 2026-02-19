import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

const About = ({setPlaystate}) => {
  return (
    <div className='about'>
        <div className="about-left">
<img src={about_img} alt="" className='about-img' />
<img src={play_icon} alt="" className='play-icon'onClick={()=>{setPlaystate(true)}}/>

        </div>
        <div className="about-right">

<h3>ABOUT UNIVERSISTY</h3>
<h2>Nurturing Tomorrow's Leaders Today</h2>
<p>College is a place where students gain knowledge and build their future. It helps students improve their skills and think creatively. College life also teaches discipline, responsibility, and confidence.</p>
<p>College plays a vital role in shaping a student’s personality. It provides opportunities to participate in academics, sports, and cultural activities. These experiences prepare students for real-life challenges.</p>
<p>College life is full of learning and new experiences. Students make friends, explore their interests, and develop independence. It is an important step toward achieving career goals.</p>
        </div>
      
    </div>
  )
}

export default About
