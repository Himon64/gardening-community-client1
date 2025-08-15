import React from "react";
import { useLoaderData } from "react-router";
import GardenProfile from "./GardenProfile";
import Marquee from "react-fast-marquee";

const GardenersProfile = () => {
  const gardeners = useLoaderData();

  return (
    <div>
      <div className="w-7/12 mx-auto">
        <Marquee speed={40}>
          <h1 className=" text-center pl-3 md:pl-0 text-2xl md:text-4xl lg:text-5xl font-semibold text-green-600 hover:text-yellow-500 my-10">
            Active Gardeners Profile
          </h1>
        </Marquee>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {gardeners?.map((gardener) => (
            <GardenProfile
              key={gardener._id}
              gardener={gardener}
            ></GardenProfile>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GardenersProfile;
