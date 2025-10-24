import React from "react";
import { useParams } from "react-router";
import useApps from "../hooks/useApps";
import downIcon from "../assets/icon-downloads.png";
import ratingIcon from "../assets/icon-ratings.png";
import reviewIcon from "../assets/icon-review.png";

const AppsDetails = () => {
  const { id } = useParams();
  const { apps, loading } = useApps();
  console.log(apps);

  const app = apps.find((a) => a.id === Number(id));

  if (loading) return <p>loading...</p>;

  const { title, image, downloads, ratingAvg, reviews } = app || {};

  return (
    <div className="flex justify-baseline items-center gap-7 border-b-2 border-gray-300 max-w-[1440px] mx-auto py-3 mt-[30px]">
      <img src={image} alt="" className="w-[250px] h-[250px]" />
      <div className="w-full">
        <div className="pb-2 border-b-2 border-gray-200 w-full">
          <h1 className="font-bold text-3xl text-[#001931]">{title} </h1>
          <p className="font-semibold text-gray-400">
            Developed by{" "}
            <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              productive.io
            </span>
          </p>
        </div>
        <div className="flex gap-10 items-center my-3">
          <div className="">
            <img src={downIcon} alt="" />
            <small className="text-gray-500">Downloads</small>
            <h1 className="text-2xl font-bold">{downloads} </h1>
          </div>
          <div className="">
            <img src={ratingIcon} alt="" />
            <small className="text-gray-500">Average Ratings</small>
            <h1 className="text-2xl font-bold">{ratingAvg}</h1>
          </div>
          <div className="">
            <img src={reviewIcon} alt="" />
            <small className="text-gray-500">Total Reviews</small>
            <h1 className="text-2xl font-bold">{reviews}</h1>
          </div>
        </div>
        <div className="">
          <button className="btn bg-[#00D390] text-white font-semibold">
            Install Now (291 MB)
          </button>
        </div>
      </div>
    </div>
  );
};

export default AppsDetails;
