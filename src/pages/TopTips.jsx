import React from "react";


const TopTips = ({ tipsData }) => {
    const{description,image,likes,title,views} = tipsData || { };
  return (
    <div className="card bg-base-100 shadow-sm">
      <figure className="px-2 pt-2 md:px-3 md:pt-3 lg:px-10 lg:pt-10">
        <img
          src={image}
          alt="Shoes"
          className="rounded-xl w-full h-[107px] lg:h-[157px] object-cover"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title text-[15px] lg:text-[18px] text-green-700 hover:text-yellow-500">{title}</h2>
        <p className="text-gray-600">
         {description}
        </p>
        <div className="flex">
            Likes : <p className="pl-2 font-semibold">{likes}</p>
            Views : <p className="pl-2 font-semibold">{views}</p>
        </div>
      </div>
    </div>
  );
};

export default TopTips;
