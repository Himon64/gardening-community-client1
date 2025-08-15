import React from 'react';
import { GoArrowLeft } from "react-icons/go";
import { useNavigate } from 'react-router';

const BenefitsCommunity = () => {
    const navigate = useNavigate();
    return (
        <div >
            <div className='w-7/12 mx-auto'>
                <img className='w-full h-[600px] my-12 object-cover rounded-4xl' src="https://i.postimg.cc/rpLpQFP7/image-7.jpg" alt="" />
                <h2 className='text-7xl text-green-500 font-semibold'>Get involved</h2>
                <p className='text-gray-500 text-3xl py-4'>From joining a school or community gardening programme, to volunteering or donating to one of our projects, all of us can help make the Bangladesh a greener and more beautiful place</p>
            </div>
            <div className="bg-green-600 mt-10">
                <div className='w-7/12 mx-auto'>
                    <div className="divider divider-neutral text-5xl text-white py-10">Benefits for your community</div>
                    <div className='flex justify-between gap-5'>
                        <div className='text-2xl text-white pb-10 space-y-3'>
                            <li>Pride of place: public spaces improved by the people that use them allows a sense of ownership and shared learning – for lasting benefit</li>
                            <li>Greener surrounds: more gardens means a cleaner and greener place to live and visit (91.5% of recently surveyed Britain in Bloom and RHS It’s Your Neighbourhood groups listed this as a key benefit to taking part)</li>
                            <li>A healthier environment: attracting wildlife with plants could help to boost local biodiversity and tackle air pollution</li>
                        </div>
                        <div className='text-2xl text-white space-y-3'>
                            <li>Transformation: community gardens can regenerate run-down areas and boost the local economy</li>
                            <li>Safer streets: cleaner, greener environments have been linked to lower crime rates and reduced anti-social behaviour</li>
                            <li>Healthier communities: local food growing can help people make better eating choices, while green exercise is linked to better mental and physical health</li>
                        </div>
                    </div>
                </div>
               <div className='text-center py-10'>
                   <button onClick={()=>navigate(-1)}
                    className='btn  hover:bg-amber-500 hover:text-white'><GoArrowLeft size={22}/>Go back</button>
               </div>
            </div>
        </div>
    );
};

export default BenefitsCommunity;