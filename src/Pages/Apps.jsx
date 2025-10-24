import React, { useState } from "react";
import useApps from "../hooks/useApps";
import AppsCard from "./AppsCard";

const Apps = () => {
  const { apps } = useApps();

  const [search, setSearch] = useState("");
  const term = search.trim().toLocaleLowerCase();
  const searchedApps = term
    ? apps.filter((app) => app.title.toLocaleLowerCase().includes(term))
    : apps;
  console.log(searchedApps);

  return (
    <div>
      <div className="max-w-[1440px] mx-auto text-center my-[40px]">
        <div className="">
          <h1 className="font-bold text-4xl my-3">Our All Applications</h1>
          <p className="text-gray-600">
            Explore All Apps on the Market developed by us. We code for Millions
          </p>
        </div>
      </div>
      <div className="max-w-[1440px] mx-auto text-center">
        <div className="flex justify-between items-center my-5">
          <h2 className="font-semibold text-lg">
            <span>({searchedApps.length})</span> Apps Found
          </h2>
          <label className="input font-semibold">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="search"
              placeholder="🔍 Search App"
            />
          </label>
        </div>

        <div className="grid md:grid-cols-4 grid-cols-1 gap-7 justify-center items-center">
          {searchedApps.map((app) => (
            <AppsCard key={app.id} app={app}></AppsCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Apps;
