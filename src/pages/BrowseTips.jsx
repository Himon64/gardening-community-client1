import React, { useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { FaEye } from "react-icons/fa";

const BrowseTips = () => {
    const initialGarden = useLoaderData();
    const[gardeners,setGardeners] = useState(initialGarden);
    return (
        <div>
      <h1 className="text-3xl text-center">
        Gardeners : {initialGarden.length}
      </h1>

      <div className="w-full overflow-x-auto">
  <table className="table table-zebra w-full text-sm md:text-base">
    {/* head */}
    <thead className="bg-gray-100 hidden md:table-header-group">
      <tr>
        <th>No</th>
        <th>Fruits name/Image</th>
        <th>User Name</th>
        <th>Email</th>
        <th>Difficulty</th>
        <th>Status</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      {gardeners.map((gardener, index) => (
        <tr
          key={gardener._id}
          className="block md:table-row border md:border-0 mb-4 md:mb-0 rounded-lg md:rounded-none shadow md:shadow-none"
        >
          <td className="block md:table-cell p-2">
            <span className="font-semibold md:hidden">No: </span>
            {index + 1}
          </td>

          <td className="block md:table-cell p-2">
            <div className="flex items-center gap-3">
              <div className="avatar">
                <div className="mask mask-squircle h-12 w-12">
                  <img src={gardener.image} alt="Fruit" />
                </div>
              </div>
              <div>
                <div className="font-bold">{gardener.plantType}</div>
                <div className="text-sm opacity-50">{gardener.address}</div>
              </div>
            </div>
          </td>

          <td className="block md:table-cell p-2">
            <span className="font-semibold md:hidden">User Name: </span>
            {gardener.username}
          </td>

          <td className="block md:table-cell p-2">
            <span className="font-semibold md:hidden">Email: </span>
            {gardener.userEmail}
          </td>

          <td className="block md:table-cell p-2">
            <span className="font-semibold md:hidden">Difficulty: </span>
            {gardener.difficulty}
          </td>

          <td className="block md:table-cell p-2">
            <span className="font-semibold md:hidden">Status: </span>
            {gardener.availability}
          </td>

          <td className="block md:table-cell p-2">
            <Link to={`/gardenDetails/${gardener._id}`}>
              <button className="btn btn-xs">
                <FaEye size={15} />
              </button>
            </Link>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

    </div>
    );
};

export default BrowseTips;