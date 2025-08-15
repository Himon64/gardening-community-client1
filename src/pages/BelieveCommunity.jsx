import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { GoArrowRight } from "react-icons/go";
import { Link } from "react-router";


const BelieveCommunity = () => {
     useEffect(() => {
          AOS.init({
            duration: 2900,
            once: true,
          });
        }, []);
  return (
    <div className="bg-green-600 rounded-t-4xl my-10">
      <div className="flex flex-col lg:flex-row w-7/12 mx-auto justify-between">
        <div>
          <h1 className="text-white text-2xl md:text-3xl lg:text-4xl py-6">Why we believe in community gardening</h1>
          <p className="text-white">
            Plants and people have the power to create lasting change. That’s
            why the RHS are <br /> passionate about celebrating growing projects of all
            scales. Whether you’re growing <br /> herbs with a neighbour or developing
            a space for wildlife - creating new social <br /> connections through
            gardening can transform our wellbeing and environment for the
            better.
          </p>
          <Link to={'/benefitsCommunity'}><button className="btn hover:bg-amber-500 hover:text-white mt-8 rounded-4xl">Find out More <GoArrowRight size={20} /></button></Link>
        </div>
        <div>
          <img className=" md:w-[500px] md:h-[400px] lg:w-[400px] lg:h-[300px] object-cover p-2 py-4 md:py-3 " 
          src="https://i.postimg.cc/GphGpthv/vy003.png" alt="" />
        </div>
      </div>
    </div>
  );
};

export default BelieveCommunity;
