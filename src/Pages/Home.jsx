import React from "react";
import googleImg from "../assets/google.png";
import appStoreImg from "../assets/appstore.png";
import heroImg from "../assets/hero.png";
import State from "./State";
import { NavLink, useLoaderData } from "react-router";
import AppsCard from "./AppsCard";
import useApps from "../hooks/useApps";

const Home = () => {
  const { apps, loading, error } = useApps();
  console.log(apps);

  const trendingApps = apps.slice(0, 8);

  return (
    // banner section
    <div className="">
      <div className="max-w-[1440px] mx-auto text-center mt-[50px] space-y-4">
        <div className="">
          <h1 className="text-[#001931] font-bold text-5xl">
            We Build <br />
            <span className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              Productive
            </span>{" "}
            Apps
          </h1>
        </div>
        <p className="md:px-10 md:text-sm font-semibold text-gray-600">
          At HERO.IO , we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.
          <br />
          Our goal is to turn your ideas into digital experiences that truly
          make an impact.
        </p>
        <div className="flex justify-center items-center gap-3">
          <a
            href=""
            className="flex px-3 py-2 gap-2 border-2 border-gray-200 rounded-sm"
          >
            <img src={googleImg} alt="" className="w-5  " />
            <button className="font-semibold">Google Play</button>
          </a>
          <a
            href=""
            className="flex px-3 py-2 gap-2 border-2 border-gray-200 rounded-sm"
          >
            <img src={appStoreImg} alt="" className="w-5 " />
            <button className="font-semibold">App Store</button>
          </a>
        </div>
        <div className="flex justify-center items-center mt-6">
          <img
            src={heroImg}
            alt=""
            className="md:w-[500px] md:h-[270px] w-[300px] h-[200px]"
          />
        </div>
      </div>
      <State></State>
      <div className="max-w-[1440px] mx-auto text-center my-[40px]">
        <div className="">
          <h1 className="font-bold text-4xl my-3">Trending Apps</h1>
          <p className="text-gray-600">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto text-center">
        <div className="grid md:grid-cols-4 grid-cols-1 gap-7 justify-center items-center">
          {trendingApps.map((app) => (
            <AppsCard key={app.id} app={app}></AppsCard>
          ))}
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto text-center mt-8  ">
        <NavLink to="/apps">
          <button
            className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] py-2 px-7 text-white font-bold rounded-lg hover:scale-105 transition ease-in-out cursor-pointer
        "
          >
            Show All
          </button>
        </NavLink>
      </div>
    </div>
  );
};

export default Home;
