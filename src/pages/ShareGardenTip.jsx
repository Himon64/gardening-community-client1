import React from "react";
import Swal from "sweetalert2";

const ShareGardenTip = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const gardenerData = Object.fromEntries(formData.entries());

    // mongodb
    fetch("https://gardening-community-server-chi.vercel.app/gardener", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(gardenerData),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            title: "Submit Successfully!",
            icon: "success",
            draggable: true,
          });
        }
      });
  };

  return (
    <div className="p-24">
      <div className="p-12 text-center space-y-4">
        <h1 className="text-6xl text-green-800 hover:text-yellow-500"> New Gardening</h1>
        <p>
          This comprehensive guide covers how to start a vegetable garden from
          scratch, which vegetables to grow, and when to plant what. We’ve also
          added a “starter” garden plan consisting of easy-to-grow vegetables,
          companion planting techniques, and some lovely flowers! Let this year
          be the year that you grow a successful garden!
        </p>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Title</label>
            <input
              type="text"
              name="title"
              className="input w-full"
              placeholder="How I Grow Tomatoes Indoors"
              required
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
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Difficulty Level</label>
            <select
              className="bg-white py-2"
              id="difficulty"
              name="difficulty"
              required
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
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Category</label>
            <select
              className="bg-white py-2"
              id="category"
              name="category"
              required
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
            />
          </fieldset>
        </div>
        <input type="submit" className="btn w-full mt-5" value="Submit" />
      </form>
    </div>
  );
};

export default ShareGardenTip;
