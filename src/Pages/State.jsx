import React from "react";

const State = () => {
  return (
    <div className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white text-center md:p-16 p-10">
      <h2 className="font-bold md:text-4xl text-3xl ">
        Trusted by Millions, Built for You
      </h2>

      <div className="flex flex-col md:flex-row  md:justify-around justify-between  items-center mx-auto mt-4">
        <div className="">
          <small>Total Downloads</small>
          <h1 className="font-bold md:text-4xl text-lg md:my-3 ">29.6M</h1>
          <small>21% more than last month</small>
        </div>
        <div className="my-3">
          <small>Total Reviews</small>
          <h1 className="font-bold md:text-4xl text-lg md:my-3">906K</h1>
          <small>46% more than last month</small>
        </div>
        <div className="">
          <small>Active Apps</small>
          <h1 className="font-bold md:text-4xl text-lg md:my-3">132+</h1>
          <small>31 more will Launch</small>
        </div>
      </div>
    </div>
  );
};

export default State;
