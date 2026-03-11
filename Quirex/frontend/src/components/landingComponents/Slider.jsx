import React from 'react'
import {  FaHome } from "react-icons/fa";
import Typewriter from "typewriter-effect";


const Slider = () => {
  return (
    <>
  <div className="row bg py-5" style={{ minHeight: "400px" }}>
      <div className="col-10 mx-auto">
        <div className="row d-flex align-items-center">
          {/* Text Content */}
          <div className="col-sm-6  mb-4 ">
            <p className="fs-5">
              <FaHome className="me-2 ic" />
              Real Estate Agency
            </p>
            <b className="typewriter">
             
              <Typewriter
  options={{
    strings: [' Find the  exciting Dream House.'],
    autoStart: true,
    loop: true,
  }}
/>
            </b>
            <p className='mt-3'>
             It is a comfortable feeling to know that you stand on your own ground. Land is about the only thing that can't fly away.
             Don't wait to buy real estate,buy real estate and wait...
            </p>
            <button className="btn btn1">Make An Enquiry</button>
          </div>

          {/* Image Content */}
          <div className="col-sm-6  text-center">
            <img
              src="/slider.png"
              alt="Real Estate"
              className="img-fluid rounded "
              style={{ maxHeight: "550px" }}
            />
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Slider