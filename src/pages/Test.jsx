import React, { use } from 'react';
import Marquee from 'react-fast-marquee';

const dataPromise = fetch('https://gardening-community-server-chi.vercel.app/gardeners-tips').then(res => res.json());
const Test = () => {
    const promises = use(dataPromise);
    return (
        <div>
            <Marquee>
                <div className='flex gap-5'>
                {
                promises.map((promise,index) => <div key={index}>
                    <img className=' w-[100px] h-[50px] md:w-[130px] md:h-[100px] lg:w-[277px] lg:h-[157px] object-cover ml-2 rounded' src={promise.image} alt="" />
                </div>)
            }
            </div> 
            </Marquee>   
        </div>
    );
};

export default Test;