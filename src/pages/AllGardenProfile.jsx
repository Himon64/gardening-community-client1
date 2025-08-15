import React from 'react';
import { IoIosStarOutline } from "react-icons/io";
import { Link } from 'react-router';

const AllGardenProfile = ({allGardener}) => {
    const{experiences,gender,age,image,name,status,totalSharedTips} = allGardener || { };
    return (
           <div className="card bg-green-600 rounded-br-[60px] rounded-tl-[50px] text-white shadow hover:shadow-2xl">
            
             <figure>
                 <Link to='/profile'>
               <img className="rounded-br-[80px] rounded-bl-[80px] w-full h-[230px] object-cover"
                 src={image}
                 alt="Shoes"
               />
                </Link>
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

export default AllGardenProfile;