import React from 'react'
import Sliders from './Sliders'

const FeaturedGames = () => {
    return (
        <>
            <section className='bg-[url(/images/hero-bg.png)] bg-cover bg-center bg-no-repeat md:h-[520px] flex items-center justify-center'>
                <div className='bg-featuredGamesBg py-28 md:py-36'>
                    <div className='md:max-w-[872px] mx-auto ' data-aos="zoom-in">
                        <h1 className='text-3xl md:text-5xl lg:text-[56px] md:leading-[80px] font-adlery font-medium text-center text-accentLightYellow leading-tight'>
                            Unleash Your Inner Champion <br />
                            Dive into the Ultimate Gaming Experience!
                        </h1>
                        <div className='text-xl gap-3  md:gap-7 mt-12 flex items-center justify-center'>
                            <button className='text-white w-[120px] md:w-[160px] font-montserrat font-medium uppercase border border-white py-2.5 rounded-md md:rounded-xl  hover:text-accentLightYellow hover:border-accentLightYellow transition-all duration-300 text-sm md:text-base'>know more</button>
                            <button className='bg-accentYellow  w-[120px] md:w-[160px] font-montserrat font-bold uppercase text-white py-2.5  rounded-md md:rounded-xl  hover:bg-accentLightYellow transition-all duration-300 text-sm md:text-base animate-pulse
 hover:animate-none'> get now</button>
                        </div>
                    </div>
                </div>
            </section>
            <div className='bg-primary py-2 md:py-5'>
                <div className='container flex flex-col gap-6 md:flex-row md:justify-between md:items-center'>
                    <div data-aos="fade-right"
                        data-aos-offset="100"
                        data-aos-easing="ease-in-sine">
                        <h6 className='text-base md:text-[28px] font-bold font-montserrat mb-1 uppercase text-white'>featured games</h6>
                        <p className='text-sm md:text-base font-poppins font-medium text-white'>Top Picks - Hottest Games of the Season</p>
                    </div>
                    <div data-aos="fade-left"
                        data-aos-offset="100"
                        data-aos-easing="ease-in-sine">
                        <button className='text-white text-sm md:text-xl font-montserrat font-semibold uppercase border border-white py-1.5 md:py-2.5 px-5 rounded-md md:rounded-xl  hover:text-accentLightYellow hover:border-accentLightYellow transition-all duration-300 '>see all</button>

                    </div>
                </div>
            </div>
            <section className='bg-[#131212] py-10'>
                <div className=''>
                    <Sliders />
                </div>
            </section>
        </>
    )
}

export default FeaturedGames