import React from "react";
import "./Event.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import event1 from "../assets/client1.webp";
import event2 from "../assets/client2.webp";
import event3 from "../assets/client3.webp";
import event4 from "../assets/client7.webp";
import event5 from "../assets/client8.webp";
import event6 from "../assets/client9.webp";


function Events() {


  const events = [
    {
      image: event1,
      title: "Annual Day Celebration",
      description:
        "Celebrating our achievements, teamwork, and success together with our entire team.",
    },
    {
      image: event2,
      title: "Team Sharing",
      description:
        "Sharing ideas, learning together, and building stronger relationships.",
    },
    {
      image: event3,
      title: "Festival Celebration",
      description:
        "Celebrating festivals together with joy and enthusiasm.",
    },
    {
      image: event4,
      title: "Employee Recognition",
      description:
        "Recognizing outstanding employee contributions and achievements.",
    },
    {
      image: event5,
      title: "Workshop & Training",
      description:
        "Learning new skills through workshops and training sessions.",
    },
    {
      image: event6,
      title: "Fun Team Activities",
      description:
        "Creating memorable moments through exciting team-building activities.",
    },
  ];


  return (

    <section className="events-section">


      <div className="events-heading">

        <h2>
          Events & Celebrations
        </h2>

        <p>
          Moments that bring our team together.
        </p>

      </div>



      <Swiper

        modules={[Navigation, Pagination, Autoplay]}

        spaceBetween={20}

        slidesPerView={3}

        navigation

        pagination={{
          clickable:true
        }}

        autoplay={{
          delay:2500,
          disableOnInteraction:false
        }}

        breakpoints={{

          0:{
            slidesPerView:1
          },

          600:{
            slidesPerView:2
          },

          992:{
            slidesPerView:3
          }

        }}

      >


        {
          events.map((event,index)=>(

            <SwiperSlide key={index}>


              <div className="event-card">


                <img
                  src={event.image}
                  alt={event.title}
                />



                <h3>
                  {event.title}
                </h3>



                <p className="event-description">
                  {event.description}
                </p>



              </div>


            </SwiperSlide>

          ))
        }


      </Swiper>


    </section>

  );

}


export default Events;