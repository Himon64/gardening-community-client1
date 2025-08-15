import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link, useLoaderData } from "react-router";
import { GoArrowLeft } from "react-icons/go";
import { GoArrowRight } from "react-icons/go";

const GardenerDetails = () => {
  useEffect(() => {
    AOS.init({
      duration: 2900,
      once: true,
    });
  }, []);
  const data = useLoaderData();
  const {
    availability,
    category,
    description,
    difficulty,
    image,
    plantType,
    title,
    userEmail,
    username
  } = data || {};
  return (
    <div>
      <div className="relative">
        <img
          data-aos="flip-down"
          className=" w-full h-[200px] lg:h-[500px] object-cover"
          src="https://i.postimg.cc/8CncvY1J/Screenshot-2024-05-09-at-9.webp"
          alt=""
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center flex-col">
          <Link to="/">
            <button className="cursor-pointer p-3 text-white text-[16px]  md:text-2xl">
              Home
            </button>
          </Link>
          <h1 data-aos="fade-left" className="text-white text-4xl md:text-6xl lg:text-7xl">
            Gardener Details
          </h1>
        </div>
      </div>
      <div className="w-8/12 mx-auto my-10">
        <h1 data-aos="fade-right" className="text-3xl md:text-4xl lg:text-5xl text-center text-green-700 hover:text-yellow-500">
          A Garden Details
        </h1>
        <div className="flex flex-col lg:flex-row justify-between gap-9 mt-10 items-center">
          <div>
            <img
              data-aos="fade-up"
              className="rounded w-full md:w-[800px] md:h-[400px] object-cover"
              src={image}
              alt=""
            />
          </div>
          <div data-aos="fade-down" className="space-y-1">
            <h1 className="text-[20px] md:text-2xl text-green-700 hover:text-yellow-500">{title}</h1>
            <h3>
              <span className="font-semibold">PlantType</span> : {plantType}
            </h3>
            <h3>
              <span className="font-semibold">Status</span> : {availability}
            </h3>
            <h3>
              <span className="font-semibold">Category</span> : {category}
            </h3>
            <p>
              <span className="font-semibold">Description : </span>
              {description}
            </p>
            <h3>
              <span className="font-semibold">Difficulty</span> : {difficulty}
            </h3>
            <h2>
              <span className="font-semibold">User Name </span>: {username}
            </h2>
            <h3>
              <span className="font-semibold">User Email</span> : {userEmail}
            </h3>
            <Link to="/browser">
              <button className="btn bg-amber-300 hover:bg-green-600 hover:text-white">
                <GoArrowLeft size={22} />
                Go back
              </button>
            </Link>
          </div>
        </div>

        <div>
          <h1 className="text-center font-semibold text-2xl md:text-4xl lg:text-5xl text-green-700 hover:text-yellow-500 my-10">
            How to grow fruit plant – some information
          </h1>
          <img
            className="rounded-2xl w-full lg:h-[600px] mb-5 object-cover"
            src={image}
            alt=""
          />
          <div className="grid grid-cols-1 md:grid-cols-2 space-y-2 md:gap-3">
            <div>
              <h3 className="text-[22px] lg:text-2xl">1️⃣ Choose the Location</h3>
              <li>
                Select an open area that gets at least 6–8 hours of direct
                sunlight per day.
              </li>
              <li>
                Make sure the soil has good drainage so water doesn’t stagnate.
              </li>
              <li>Loose, fertile soil is best.</li>
            </div>

            <div>
              <h3 className="text-[22px] lg:text-2xl">2️⃣ Prepare the Soil</h3>
              <li>
                Mix soil with compost or manure and sand to make it loose and
                fertile.
              </li>
              <li>
                A soil pH between 5.5 and 7.0 works for most fruit plants.
              </li>
              <li>Remove any weeds before planting.</li>
            </div>

            <div>
              <h3 className="text-[22px] lg:text-2xl">3️⃣ Planting Seeds or Saplings</h3>
              <li>If planting saplings, choose healthy, disease-free ones.</li>
              <li>
                If using seeds, germinate them in a seed tray first, then
                transplant them.
              </li>
              <li>
                Give enough spacing around the plant for the roots to grow.
              </li>
            </div>

            <div>
              <h3 className="text-[22px] lg:text-2xl">4️⃣Watering</h3>
              <li>
                Water regularly in the beginning (daily in hot seasons, every
                2–3 days in cooler seasons).
              </li>
              <li>Avoid overwatering — waterlogging can rot the roots.</li>
            </div>

            <div>
              <h3 className="text-[22px] lg:text-2xl"> 5️⃣ Fertilizing</h3>
              <li>Apply compost or organic manure once a month.</li>
              <li>
                During fruiting, add potassium- and phosphorus-rich fertilizer.
              </li>
              <li>
                If using chemical fertilizers, follow the recommended dosage.
              </li>
            </div>

            <div>
              <h3 className="text-[22px] lg:text-2xl">6️⃣Care and Pruning</h3>
              <li>Remove dead or infected branches.</li>
              <li>
                Control pests and diseases early (organic pest control is
                safer).
              </li>
              <li>
                Prune overcrowded branches to allow air and sunlight inside.
              </li>
            </div>

            <div>
              <h3 className="text-[22px] lg:text-2xl">7️⃣ Harvesting</h3>
              <li>The harvest time depends on the plant variety.</li>
              <li>Pick ripe fruits gently to avoid damaging the branches.</li>
            </div>
          </div>
          <div className="text-center mt-2">
            <Link to="/gardenDesign">
              <button className="btn bg-amber-300 hover:bg-green-600 hover:text-white">
                see more
                <GoArrowRight size={22} />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GardenerDetails;
