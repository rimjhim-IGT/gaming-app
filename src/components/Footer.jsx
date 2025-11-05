import React from 'react'

const Footer = () => {
  return (
    <footer className='bg-footerBg py-8 md:py-16'>
        <div className='flex flex-col justify-center items-center gap-6'>
            <div className='w-[180px] h-[58px]'>
                <img src="/images/footer-logo.png" alt="footer-logo" className='w-full h-auto '/>
            </div>
            <ul className='text-sm md:text-xl font-semibold text-white flex flex-wrap justify-center gap-4 md:gap-8 uppercase font-montserrat'>
                <li className='hover:text-accentLightYellow transition-all duration-300'><a href='/'>Product</a> </li>
                <li className='hover:text-accentLightYellow transition-all duration-300'><a href='/'>Features</a> </li>
                <li className='hover:text-accentLightYellow transition-all duration-300'><a href='/'>Pricing</a> </li>
                <li className='hover:text-accentLightYellow transition-all duration-300'><a href='/'>Resources</a> </li>  
                <li className='hover:text-accentLightYellow transition-all duration-300'><a href="/">Careers</a></li>
                <li className='hover:text-accentLightYellow transition-all duration-300'><a href="/">Help</a></li>
                <li className='hover:text-accentLightYellow transition-all duration-300'><a href="/">Privacy Policy</a></li>
            </ul>
            <p className='text-white text-xs md:text-base font-light font-montserrat'>designed by new tech fusion cyber tech</p>
        </div>
    </footer>
  )
}

export default Footer