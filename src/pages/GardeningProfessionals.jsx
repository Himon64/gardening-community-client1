import React from 'react';

const GardeningProfessionals = () => {
    return (
        <div className='w-7/12 mx-auto mb-10'>
            <h1 className='text-2xl md:text-4xl lg:text-5xl text-center text-green-600 hover:text-yellow-500'>Gardening Professionals</h1>
            <p className='text-[17px] md:text-[20px] lg:text-2xl text-gray-500 py-7'>Garden Savvy's Community helps you connect with gardeners who share the same passion as you.</p>
            <div className='flex flex-col md:flex-col lg:flex-row gap-5'>
                <img data-aos="fade-up"
                 className='md:w-full lg:w-2/6'
                 src="https://i.postimg.cc/rpdjcTCV/image-8.jpg" alt="" />
                <div data-aos="fade-down"
                 className='text-[17px] md:text-[20px] lg:text-2xl text-gray-500 space-y-2 '>
                    <p>Find your favorite suppliers and gardening influencers. Keep up to date with their discounts, content, and seasonal horticulture reminders.</p>
                    <p>If you are a business owner, our gardening community platform is an easy way to connect with your target customers. Post your discounts or upload images of your new inventory. Use hashtags to help customers find you. Connect with your customers today!</p>
                </div>
            </div>
        </div>
    );
};

export default GardeningProfessionals;