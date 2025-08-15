import React, { useEffect } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";
import { useNavigate } from 'react-router';
import { GoArrowLeft } from "react-icons/go";

const ProfileDetails = () => {
     useEffect(() => {
          AOS.init({
            duration: 2900,
            once: true,
          });
        }, []);
    const navigate = useNavigate();
    return (
        <div className='w-7/12 mx-auto'>
            <h1 data-aos="fade-left"
             className='text-3xl md:text-5xl text-green-700 text-center my-7'> A Gardener Details</h1>
            <div>
                <img data-aos="zoom-in"
                 className='w-full' src="https://i.postimg.cc/PJNrYyht/Team-planting-day.jpg" alt="" />
                <h2 className='text-2xl md:text-3xl text-center text-green-600 py-4'>A gardener is someone who cultivates and maintains plants, flowers, and outdoor spaces.</h2>
                <p className='text-gray-500'>Their work involves a wide range of tasks, from planting and pruning to lawn care and pest control. Gardeners may work in various settings, including private gardens, parks, and public spaces. </p>
            </div>
            <div>
                <h3 className='text-[20px] md:text-2xl text-green-600 py-4'>Key Responsibilities and Tasks:</h3>
                <h3 className='text-[20px] md:text-2xl  text-green-600 '>Planting and Cultivating:</h3>
                <p className='text-gray-500 py-3'>Gardeners are responsible for planting seeds, seedlings, and mature plants, ensuring they receive proper care and nourishment. </p>
                <h3 className='text-[20px] md:text-2xl  text-green-600 '>Pruning and Trimming:</h3>
                <p className='text-gray-500 py-3'>They prune trees, shrubs, and hedges to maintain their shape, health, and appearance. </p>
                <h2 className='text-2xl text-green-600'>Lawn Care:</h2>
                <p className='text-gray-500'>This includes mowing, edging, and other tasks to maintain healthy and attractive lawns. </p>
                <h3 className='text-[20px] md:text-2xl  text-green-600 py-4'>Pest and Disease Control:</h3>
                <p className='text-gray-500'>Gardeners identify and manage pests and diseases that can affect plants, using appropriate treatments when necessary.</p>
                <h3 className='text-[20px] md:text-2xl  text-green-600 py-4'>Soil Management:</h3>
                <p className='text-gray-500'>They may test and amend soil to ensure optimal conditions for plant growth.</p>
                <h3 className='text-[20px] md:text-2xl text-green-600  py-4'>Garden Design and Maintenance:</h3>
                <p className='text-gray-500'>Some gardeners also plan and design gardens, incorporating various elements like pathways, structures, and water features. </p>
                <h3 className='text-green-600 text-[20px] md:text-2xl  py-4'>Using Tools and Equipment:</h3>
                <p className='text-gray-500'>Gardeners utilize a variety of tools, from hand tools to power equipment, safely and effectively. </p>
                <h3 className='text-green-600 text-[20px] md:text-2xl py-4'>Working Environment:</h3>
                <h2 className='text-green-600 text-2xl py-4'>Outdoors:</h2>
                <p className='text-gray-500'>Gardening is primarily an outdoor activity, often requiring work in various weather conditions. </p>
                <h3 className='text-green-600 text-[20px] md:text-2xl py-4'>Physical Fitness:</h3>
                <p className='text-gray-500'>The job can be physically demanding, involving lifting, digging, and other strenuous activities. </p>
                <h3 className='text-green-600 text-[20px] md:text-2xl py-3'>Variety of Settings:</h3>
                <p className='text-gray-500'>Gardeners may work in private residences, public parks, commercial properties, or other outdoor spaces. </p>
                <h3 className='text-green-600 text-[20px] md:text-2xl py-4'>Career Progression:</h3>
                <li><span className='font-semibold'>Entry-Level Positions:</span> Junior gardeners may start with basic tasks and gradually gain experience. </li>
                <li><span className='font-semibold'>Head Gardener/Horticultural Manager:</span> With experience, gardeners can advance to positions overseeing larger projects and teams. </li>
                <li><span className='font-semibold'>Specialized Roles:</span> Some gardeners pursue specialized areas, such as landscaping, arboriculture, or garden design. </li>
            </div>
            <div className='text-center my-7'>
                <button onClick={()=>navigate(-1)} className='btn bg-amber-400 hover:bg-green-600 hover:text-white'><GoArrowLeft size={22}/>Go Back</button>
            </div>
        </div>
    );
};

export default ProfileDetails;
