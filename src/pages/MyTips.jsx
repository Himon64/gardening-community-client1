import React, { useState } from "react";
import { Link, useLoaderData } from "react-router";
import { FaEye } from "react-icons/fa";
import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import Swal from "sweetalert2";

const MyTips = () => {
  const initialData = useLoaderData();
  const [gardeners, setGardeners] = useState(initialData);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://gardening-community-server-chi.vercel.app/gardener-both/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
                const remainingGardener = gardeners.filter(gardener => gardener._id !== id);
                setGardeners(remainingGardener);
              Swal.fire({
                title: "Deleted!",
                text: "Your gardener has been deleted.",
                icon: "success",
              });
            }
          });
      }
    });
  };

  return (
    <div>
      <h1 className="text-3xl text-center">Gardeners : {initialData.length}</h1>

  <div className="w-full overflow-x-auto">
  <table className="table table-zebra w-full text-sm md:text-base">
    {/* Table Head — Desktop only */}
    <thead className="bg-gray-100 hidden md:table-header-group">
      <tr>
        <th>No</th>
        <th>Fruits name and Image</th>
        <th>User Name</th>
        <th>Email</th>
        <th>Difficulty</th>
        <th>Status</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>
      {gardeners.map((gardener, index) => (
        <tr
          key={gardener._id}
          className="block md:table-row border md:border-0 mb-4 md:mb-0 rounded-lg md:rounded-none shadow md:shadow-none bg-white"
        >
          {/* No */}
          <td className="block md:table-cell p-2">
            <span className="font-semibold md:hidden">No: </span>
            {index + 1}
          </td>

          {/* Fruits name & Image */}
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

          {/* User Name */}
          <td className="block md:table-cell p-2">
            <span className="font-semibold md:hidden">User Name: </span>
            {gardener.username}
          </td>

          {/* Email */}
          <td className="block md:table-cell p-2">
            <span className="font-semibold md:hidden">Email: </span>
            {gardener.userEmail}
          </td>

          {/* Difficulty */}
          <td className="block md:table-cell p-2">
            <span className="font-semibold md:hidden">Difficulty: </span>
            {gardener.difficulty}
          </td>

          {/* Status */}
          <td className="block md:table-cell p-2">
            <span className="font-semibold md:hidden">Status: </span>
            {gardener.availability}
          </td>

          {/* Action */}
          <td className="hidden md:table-cell p-2">
            <div className="flex gap-1">
              <Link to={`/updateGardener/${gardener._id}`}>
                <button className="btn btn-xs">
                  <FiEdit size={15} />
                </button>
              </Link>
              <button
                onClick={() => handleDelete(gardener._id)}
                className="btn btn-xs"
              >
                <RiDeleteBin6Line size={15} />
              </button>
            </div>
          </td>

          {/* Mobile Action Buttons */}
          <td className="block md:hidden p-2">
            <div className="flex gap-2 mt-2">
              <Link to={`/updateGardener/${gardener._id}`}>
                <button className="btn btn-sm ">
                  <FiEdit size={15} /> Edit
                </button>
              </Link>
              <button
                onClick={() => handleDelete(gardener._id)}
                className="btn btn-sm  "
              >
                <RiDeleteBin6Line size={15} /> Delete
              </button>
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>



    </div>
  );
};

export default MyTips;
