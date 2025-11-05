import React from 'react'

const NewsLetter = () => {
    return (
        <section className='bg-black py-6 md:py-14 my-6 md:my-10'>
            <div className="container flex flex-col md:flex-row justify-center items-center gap-3.5" data-aos="fade-down">
                <div className='w-[264px] h-[266px]'>
                    <img src="/images/newsletter.png" alt="h-full w-full" />
                </div>
                <div>
                    <h4 className='text-white font-semibold font-montserrat text-2xl md:text-4xl mb-1'>Sign up for our newsletter</h4>
                    <p className="text-[#B7BBC0] text-sm md:text-base font-medium font-poppins mb-4 md:mb-8">Stay in the loop with everything you need to know.</p>
                    <form className='flex items-center gap-2 md:gap-6 mb-2'>
                        <input type="text" placeholder='Enter your email' className='py-2 px-4 text-base bg-white outline-none rounded-lg border border-[#D5DAE1] max-md:w-[68%]' />
                        <button className='py-2 px-4 text-base font-medium font-poppins rounded-md bg-accentYellow '>Subscribe</button>
                    </form>
                    <span className='text-xs font-medium text-[#556987]'>We care about your data in our <span className='text-accentLightYellow'>privacy policy</span></span>
                </div>
            </div>
        </section>
    )
}

export default NewsLetter