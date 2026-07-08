import React from "react";
import "./VideoTestimonials.css";

import employee1 from "../assets/Employee1.mp4";
import employee2 from "../assets/employee2.mp4";
import client1 from "../assets/clientvideo1.mp4";
import client2 from "../assets/clientvideo2.mp4";


function Testimonials() {

  const videos = [
    {
      title: "Employee Testimonial ",
      video: employee1,
      type: "Employee"
    },
    {
      title: "Employee Testimonial ",
      video: employee2,
      type: "Employee"
    },
    {
      title: "Client Testimonial ",
      video: client1,
      type: "Client"
    },
    {
      title: "Client Testimonial ",
      video: client2,
      type: "Client"
    }
  ];


  return (

    <section className="testimonial-section">


      <div className="testimonial-heading">

        <h2 style={{color:"red", fontSize:"40px"}}>
  Our Clients Love
</h2>


        <h3>
          Video Testimonials
        </h3>


        <p>
          Hear from our employees and clients about their experience.
        </p>

      </div>



      <div className="video-grid">


        {
          videos.map((item,index)=>(

            <div className="video-card" key={index}>


              <video controls>

                <source
                  src={item.video}
                  type="video/mp4"
                />

              </video>



              <h4>
                {item.title}
              </h4>



              <div className="rating">
                ★★★★★
              </div>



              <p>
                {item.type} sharing their experience with us.
              </p>



            </div>

          ))
        }


      </div>




      <button className="view-btn">
        View All Testimonials
      </button>



    </section>

  );

}


export default Testimonials;