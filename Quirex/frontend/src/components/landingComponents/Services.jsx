//services
import React from "react";

import NavBar from "./NavBar";
import { useLocation } from "react-router-dom";
const Services = () => {
 const location=useLocation(); 
 
  return (
    <>
    {location?.pathname!="/" &&   <NavBar/>}
    <div  className="row py-5 bg servicesh">
      <div className="text-center ">
      <div className="tagline ">Our Services </div>
      <h2 className="section-title">Our Main Focus</h2>
    </div>
      <div className="col-sm-10 card1 mx-auto">
        <div   data-aos="fade-right"className="row py-3">
          <div className="col-sm-4">
            <div className="card mx-auto shadow-lg p-4 border border-0">
              <img src="/home.png" className="img-fluid w-50 mx-auto"/>
              <h3 className="text-center py-2"><b>Buy a home</b></h3>
              <p className="text-center">Buying a home is a significant financial and personal decision, involving careful planning and consideration. Key aspects include budgeting, understanding financing options like mortgages, and researching potential properties and their locations. </p>
              <p className="text-center text-success py-3"><span className=" bg-light rounded-2 p-2">Find A Home &rarr;</span></p>

            </div>
          </div>
          <div  data-aos="zoom-in" className="col-sm-4">
            <div className="card mx-auto shadow-lg p-4 border border-0">
              <img src="/22.png" className="img-fluid w-50 mx-auto"/>
              <h3 className="text-center py-2"><b>Rent a home</b></h3>
              <p className="text-center">Renting a home offers flexibility and lower upfront costs, while owning builds equity and provides more long-term stability. Renting can be a good option for those who prefer not to be tied down to one location or who are not ready for the financial commitment of homeownership.</p>
              <p className="text-center text-success py-3"><span className=" bg-light rounded-2 p-2">Find A Home &rarr;</span></p>

            </div>
          </div>
          <div  data-aos="fade-left" className="col-sm-4 ">
            <div className="card mx-auto shadow-lg p-4 border border-0">
              <img src="/23.png" className="img-fluid w-50 mx-auto"/>
              <h3 className="text-center py-2"><b>Sell a home</b></h3>
              <p className="text-center">Selling a home involves several key steps and considerations. It's crucial to prepare the property, price it competitively, market it effectively, and manage the closing process.A home inspection is also important in avoiding complications during your sale. </p>
              <p className="text-center text-success py-3"><span className=" bg-light rounded-2 p-2">Find A Home &rarr;</span></p>

            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Services;