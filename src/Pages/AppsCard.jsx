import React from "react";
import downIcon from "../assets/icon-downloads.png";
import rateIcon from "../assets/icon-ratings.png";
import { Link } from "react-router";

const AppsCard = ({ app }) => {
  const { image, title, downloads, ratingAvg, id } = app;
  return (
    <Link to={`/details/${id}`}>
      <div className="card bg-white  border border-gray-300 shadow-sm hover:scale-105 transition ease-in-out p-3">
        <figure className="h-48">
          <img
            className="w-full object-cover rounded-2xl"
            src={image}
            alt="Shoes"
          />
        </figure>
        <div className="m-2">
          <h2 className="card-title mb-2">{title}</h2>

          <div className="flex justify-between items-center ">
            <div className="flex justify-between items-center bg-green-100 px-2 rounded-sm">
              <img src={downIcon} alt="" className="w-4" />
              <p className="font-semibold ml-2 text-green-700">{downloads}</p>
            </div>
            <div className="flex justify-between items-center bg-orange-100 px-2 rounded-sm">
              <img src={rateIcon} alt="" className="w-4" />
              <p className="font-semibold ml-2 text-orange-700">{ratingAvg}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AppsCard;
