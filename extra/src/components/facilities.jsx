import React from "react";
import { FaCar, FaSwimmingPool, FaShieldAlt, FaStethoscope, FaBook, FaBed, FaHome, FaCity, FaArrowRight } from "react-icons/fa";

const facilities = [
  { icon: <FaCar />, title: "Parking Space" },
  { icon: <FaSwimmingPool />, title: "Swimming Pool" },
  { icon: <FaShieldAlt />, title: "Private Security" },
  { icon: <FaStethoscope />, title: "Medical Center" },
  { icon: <FaBook />, title: "Library Area" },
  { icon: <FaBed />, title: "King Size Beds" },
  { icon: <FaHome />, title: "Smart Homes" },
  { icon: <FaCity />, title: "Flaticon-Slider" },
];

const Facilities = () => {
  return (
    <div className="facilities-container">
      {facilities.map((item, index) => (
        <div className="facility-card" key={index}>
          <div className="facility-icon">{item.icon}</div>
          <div className="facility-title">{item.title}</div>
          <div className="facility-arrow"><FaArrowRight /></div>
        </div>
      ))}
    </div>
  );
};

export default Facilities;