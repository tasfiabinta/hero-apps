import React from "react";
import logoImg from "../assets/logo.png";
import linkImg from "../assets/Link.png";
import fbImg from "../assets/FB.png";
import emailImg from "../assets/Email.png";

const Footer = () => {
  return (
    <footer className="bg-black text-white px-8  py-10 mt-[50px]">
      <div className="max-w-[1440px] mx-auto">
        <div className="grid md:grid-cols-5 grid-cols-2 md:gap-10 gap-4  border-b-[0.2px]  border-[#e5e7eb38] md:space-y-9 space-y-7 ">
          <div className="flex flex-col">
            <div className="flex justify-baseline items-center ">
              <img src={logoImg} alt="" className="w-7 h-7" />
              <h1 className="text-lg font-bold text-white ml-1.5">HERO.IO</h1>
            </div>
            <p className="text-gray-300  text-sm mt-3  ">
              From task management to habit tracking, our suite of apps is
              designed to eliminate distractions and keep you in your flow
              state. Committed to your productivity, privacy, and success.
            </p>
          </div>
          <div className="md:ml-0 ml-9">
            <h1 className="text-lg font-bold">Company</h1>
            <ul className="text-sm space-y-3 text-gray-300 mt-3">
              <li>About Us</li>
              <li>Our Mission</li>
              <li>Contact Saled</li>
            </ul>
          </div>
          <div className="">
            <h1 className="text-lg font-bold">Services</h1>
            <ul className="text-sm space-y-3 text-gray-300 mt-3">
              <li>Products & Services</li>
              <li>Customer Stories</li>
              <li>Download Apps</li>
            </ul>
          </div>
          <div className="md:ml-0 ml-9">
            <h1 className="text-lg font-bold">Information</h1>
            <ul className="text-sm space-y-3 text-gray-300 mt-3">
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Join Us</li>
            </ul>
          </div>
          <div className="">
            <h1 className="text-lg font-bold">Social Links</h1>
            <ul className="text-sm space-y-3 text-gray-300 mt-3 md:mb-0 mb-8">
              <li className="flex gap-2">
                <img src={linkImg} alt="" />
                @HERO.IO-Productive Apps
              </li>
              <li className="flex gap-2">
                <img src={fbImg} alt="" />
                @HERO.IO-Productive Apps
              </li>
              <li className="flex gap-2">
                <img src={emailImg} alt="" />
                productive.io@gmail.com
              </li>
            </ul>
          </div>
        </div>
        <div className="flex justify-center items-center mx-auto pt-8">
          <p className="text-sm text-gray-100">
            Copyright © 2025 - All right reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
