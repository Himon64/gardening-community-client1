import React, { useEffect } from "react";
import { useLoaderData } from "react-router";
import AllGardenProfile from "./AllGardenProfile";

const ExploreGardeners = () => {
  const allGardenersData = useLoaderData();
  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        fetch("https://gardening-community-server-chi.vercel.app/gardeners", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        })
          .then((res) => res.json())
          .then((data) => {
          });
      });
  }, []);

  return (
    <div className="w-7/12 mx-auto mb-10">
      <h1 className="text-center text-2xl md:text-4xl lg:text-5xl font-semibold text-green-600 hover:text-yellow-500 my-10">
        All Gardeners Profile
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {allGardenersData.map((allGardener) => (
          <AllGardenProfile
            key={allGardener._id}
            allGardener={allGardener}
          ></AllGardenProfile>
        ))}
      </div>
    </div>
  );
};

export default ExploreGardeners;
