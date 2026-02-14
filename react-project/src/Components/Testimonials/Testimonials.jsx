import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png'
import back_icon from '../../assets/back-icon.png'
import user_1 from '../../assets/user-1.png'
import user_2 from '../../assets/user-2.png'
import user_3 from '../../assets/user-3.png'
import user_4 from '../../assets/user-4.png'

const Testimonials = () => {

  const slider=useRef(0)
  let tx=0;
  const sliderForward=()=>{
  
  if(tx>-50){
    tx-=25
    slider.current.style.transform=`translate(${tx}%)`
  }
}
const sliderBackward=()=>{
  if(tx<0){
    tx+=25;
    slider.current.style.transform=`translate(${tx}%)`
}
}

  return (
    <div className='testimonials'>
      <img src={next_icon} alt="" className='next-btn' onClick={sliderForward}/>
      <img src={back_icon} alt="" className='back-btn' onClick={sliderBackward}/>
      <div className="slider">
<ul ref={slider}>
  <li>
    <div className="slide">
      <div className="user-info">
        <img src={user_1} alt="" />
        <div>
          <h3>William Jackson 1</h3>
          <span>Edusity,USA</span>
        </div>
      </div>
      <p>Our website offers well-structured courses, interactive lessons, and practical examples that help students understand concepts clearly. From programming and technology to academic subjects and skill development, we provide content that supports both beginners and advanced learners.</p>
    </div>
  </li>
  <li>
    <div className="slide">
      <div className="user-info">
        <img src={user_2} alt="" />
        <div>
          <h3>William Jackson 2</h3>
          <span>Edusity,USA</span>
        </div>
      </div>
      <p>Our website offers well-structured courses, interactive lessons, and practical examples that help students understand concepts clearly. From programming and technology to academic subjects and skill development, we provide content that supports both beginners and advanced learners.</p>
    </div>
  </li>
  <li>
    <div className="slide">
      <div className="user-info">
        <img src={user_3} alt="" />
        <div>
          <h3>William Jackson 3</h3>
          <span>Edusity,USA</span>
        </div>
      </div>
      <p>Our website offers well-structured courses, interactive lessons, and practical examples that help students understand concepts clearly. From programming and technology to academic subjects and skill development, we provide content that supports both beginners and advanced learners.</p>
    </div>
  </li>
  <li>
    <div className="slide">
      <div className="user-info">
        <img src={user_4} alt="" />
        <div>
          <h3>William Jackson 4</h3>
          <span>Edusity,USA</span>
        </div>
      </div>
      <p>Our website offers well-structured courses, interactive lessons, and practical examples that help students understand concepts clearly. From programming and technology to academic subjects and skill development, we provide content that supports both beginners and advanced learners.</p>
    </div>
  </li>
</ul>
      </div>
    </div>
  )
}
export default Testimonials
