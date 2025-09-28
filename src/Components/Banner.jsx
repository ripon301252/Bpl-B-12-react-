import React from 'react';
import bannerImg from '../assets/banner-main.png'

const Banner = ({coin, setCoin}) => {
    return (
        <div className=' bg-linear-to-r from-[#151415] via-[#67829e] to-[#151415] max-w-[1200px] mx-auto md:p-10 py-5 px-3 rounded-2xl mt-10'>
            <div className=''><img className='mx-auto' src={bannerImg} alt={bannerImg} /></div>
            <h1 className='text-center md:text-3xl text-2xl font-semibold mt-5'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
            <p className='text-center text-sm mt-5 font-bold'>Beyond Boundaries Beyond Limits</p>
            <div className='text-center mt-5'><button onClick={()=> setCoin(coin + 2000000)} className='btn'>Claim Free Credit</button></div>
            
        </div>
    );
};

export default Banner;