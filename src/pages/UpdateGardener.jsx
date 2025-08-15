import React from "react";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";
import { GoArrowLeft } from "react-icons/go";

const UpdateGardener = () => {
    const {_id,availability,category,description,difficulty,image,plantType,title,userEmail,username} = useLoaderData() || { };
    const navigate = useNavigate();
    const handleUpdate = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedGardener = Object.fromEntries(formData.entries());

        fetch(`https://gardening-community-server-chi.vercel.app/gardener-both/${_id}`,{
            method:'PATCH',
            headers:{
                'Content-Type':'application/json'
            },
            body:JSON.stringify(updatedGardener)
        })
        .then(res=> res.json())
        .then(data => {
            if(data.modifiedCount){
                 Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Gardener updated successfully.",
                    showConfirmButton: false,
                    timer: 1500
                  });
            }
        })
    }

  return (
    <div className="p-9 md:p-16 lg:p-20">
      <div className="lg:p-10 text-center ">
        <h1 className="text-2xl md:text-4xl lg:text-6xl  text-green-600 hover:text-yellow-500"> Update Gardener</h1>
        <p className="text-gray-600 text-[14px] md:text-[14px] lg:text-[16px] py-3">
          This comprehensive guide covers how to start a vegetable garden from
          scratch, which vegetables to grow, and when to plant what. We’ve also
          added a “starter” garden plan consisting of easy-to-grow vegetables,
          companion planting techniques, and some lovely flowers! Let this year
          be the year that you grow a successful garden!
        </p>
      </div>
      <form onSubmit={handleUpdate}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Title</label>
            <input
              type="text"
              name="title"
              className="input w-full"
              placeholder="How I Grow Tomatoes Indoors"
              required
              defaultValue={title}
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Plant Type</label>
            <input
              type="text"
              name="plantType"
              className="input w-full"
              placeholder="Tomatoes, Herbs, etc."
              required
              defaultValue={plantType}
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Difficulty Level</label>
            <select
              className="bg-white py-2"
              id="difficulty"
              name="difficulty"
              required
              defaultValue={difficulty}
            >
              <option value="">Select...</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Description</label>
            <textarea
              className="bg-white"
              id="description"
              name="description"
              rows="4"
              cols="40"
              placeholder="Write something about your plant..."
              required
              defaultValue={description}
            ></textarea>
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Image URL</label>
            <input
              type="url"
              name="image"
              className="input w-full"
              placeholder="https://example.com/image.jpg"
              required
              defaultValue={image}
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Category</label>
            <select
              className="bg-white py-2"
              id="category"
              name="category"
              required
              defaultValue={category}
            >
              <option value="">Select...</option>
              <option value="composting">Composting</option>
              <option value="plant-care">Plant Care</option>
              <option value="vertical-gardening">Vertical Gardening</option>
            </select>
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border my-6 p-4">
            <label className="label">Availability</label>
            <select
              className="bg-white py-2"
              id="availability"
              name="availability"
              required
              defaultValue={availability}
            >
              <option value="">Select...</option>
              <option value="public">Public</option>
              <option value="hidden">Hidden</option>
            </select>
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">User Name</label>
            <input
              type="text"
              name="username"
              className="input w-full"
              placeholder="User Name"
              required
              value={username}
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">User Email</label>
            <input
              type="email"
              name="userEmail"
              className="input w-full"
              placeholder="user@gmail.com"
              required
              value={userEmail}
            />
          </fieldset>
        </div>
        <input type="submit" className="btn w-full mt-5" value="Update" />
      </form>
      <div className="text-center mt-3">
        <button onClick={()=>navigate(-1)} className="btn bg-amber-400 hover:bg-green-600 hover:text-white"><GoArrowLeft size={22}/>Go Back</button>
      </div>
    </div>
  );
};

export default UpdateGardener;
