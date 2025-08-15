import React, { use } from 'react';
import Hero from './Hero';
import GardenersProfile from './GardenersProfile';
import { useLoaderData } from 'react-router';
// import TrendingTips from './TrendingTips';
import TopTips from './TopTips';
import Test from './Test';
import BelieveCommunity from './BelieveCommunity';
import GardeningProfessionals from './GardeningProfessionals';

const dataPromise = fetch('https://gardening-community-server-chi.vercel.app/gardeners-tips').then(res => res.json());
const Home = () => {
    const topTipsData = use(dataPromise);
    const data = useLoaderData();
    return (
        <div>
            <Hero></Hero>
            <GardenersProfile></GardenersProfile>

            <div className='w-7/12 mx-auto'>
            <h1 className=" text-center pl-3 md:pl-0 text-2xl md:text-4xl lg:text-5xl font-semibold text-green-600 hover:text-yellow-500 my-10">
            Top Trending Tips section
          </h1>
          <Test></Test>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-5'>
                {
                    topTipsData.map(tipsData => <TopTips key={tipsData._id} tipsData={tipsData}></TopTips>)
                }
            </div>
        </div>
        <BelieveCommunity></BelieveCommunity>
        <GardeningProfessionals></GardeningProfessionals>       
        </div>
    );
};

export default Home;