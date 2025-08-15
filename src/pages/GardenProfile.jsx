import React from "react";
import { IoIosStarOutline } from "react-icons/io";


const GardenProfile = ({ gardener }) => {
    const{experiences,gender,age,image,name,status,totalSharedTips} = gardener || { };
  return (
    <div className="card bg-green-600 text-white shadow hover:shadow-2xl">
      <figure>
        <img className="rounded-bl-[80px] w-full h-[200px] object-cover hover:scale-110"
          src={image}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <div className="card-actions justify-end">
          <p>Gander : {gender}</p>
        <p>Age : {age}</p>
        </div>
        <h2 className="card-title md:flex-col lg:flex-row text-[15px] lg:text-[20px]">
          Name : {name}
          <div className="badge badge-secondary">{status}</div>
        </h2>
        <h2 className="font-semibold text-[16px] lg:text-2xl">Experiences  : {experiences}</h2>
        <p>TotalSharedTips : {totalSharedTips}</p>
        <div className="card-actions justify-end">
          <IoIosStarOutline size={22}/>
          <IoIosStarOutline size={22}/>
          <IoIosStarOutline size={22}/>
          <IoIosStarOutline size={22}/>
        </div>
      </div>
    </div>
  );
};

export default GardenProfile;
