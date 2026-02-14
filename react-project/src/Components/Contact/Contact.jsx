import React from 'react'
import { useState } from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'
const Contact = () => {
    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "e5b88781-e1aa-4f1d-b1fe-107559496c8e");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
    return (
        <div className='contact'>
            <div className="contact-col">
                <h3>Send Us A Message <img src={msg_icon} alt="" /></h3>
                <p>We'd love to hear from you! Whether you have a question about our courses, need technical support, or want more information about our programs, feel free to reach out. Our team is always ready to assist you and respond as quickly as possible. Fill out the form below and we'll get back to you soon.</p>

                <ul>
  <li><img src={mail_icon} alt="" />Contact@AbhayVerma.dev</li>
 <li><img src={phone_icon} alt="" />+91 7606567890</li>
<li><img src={location_icon} alt="" />77 Massachusetts Ave,Cambridge <br /> MA 02139, United States</li>

 </ul>
            </div>
            <div className="contact-col">
                <form onSubmit={onSubmit}>
                    <label>Your Name</label>
                    <input type="text" name='name' placeholder='Enter Your Name'
                    required />
                    <label>Phone Number</label>
                    <input type="tel" name='phone' placeholder='Enter Your Mobile Number'
                    required />
                    <label>Write Your Message Here</label>
                    <textarea name="message" rows="6" placeholder='Enter Your Message'
                    required spellCheck="false"></textarea>
                    <button type='submit' className='btn dark-btn'>Submit now <img src={white_arrow} alt="" /></button>
                </form>
                <span>{result}</span>
            </div>

        </div>
    )
}

export default Contact


// e5b88781-e1aa-4f1d-b1fe-107559496c8e ------> Form id