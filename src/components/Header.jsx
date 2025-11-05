import React from 'react'
import { GiHamburgerMenu } from "react-icons/gi";
const Header = () => {
    return (
        <>
            <header className='bg-headerBg '>
                <div className='container'>
                    <div className="flex items-center justify-between md:py-5">
                        <div className='w-24 md:w-[180px]'>
                            <img src="/images/logo.png" alt="logo" className='h-auto w-full' />
                        </div>
                        <div className='hidden md:flex items-center gap-12 '>
                            <ul className='flex items-center gap-6 uppercase text-lg font-semibold font-montserrat'>
                                <li className='hover:text-secondary transition-all duration-300'> <a href="/">Home</a> </li>
                                <li className='hover:text-secondary transition-all duration-300'><a href="/">Videos</a></li>
                                <li className='hover:text-secondary transition-all duration-300'><a href="/">Games</a></li>
                                <li className='hover:text-secondary transition-all duration-300'><a href="/">Forums</a></li>
                                <li className='hover:text-secondary transition-all duration-300'><a href="/">Pages</a></li>
                                <li className='hover:text-secondary transition-all duration-300'><a href="/">Contact</a></li>
                            </ul>
                            <div className='text-base font-semibold uppercase font-montserrat'>
                                <button className='text-secondary uppercase px-6 py-2.5 rounded-xl  hover:text-primary transition-all duration-300'>login</button>
                                <button className='bg-secondary uppercase text-white px-6 py-2.5 rounded-xl  hover:bg-primary transition-all duration-300'> register</button>
                            </div>

                        </div>
                        <div className='md:hidden'>
                            <GiHamburgerMenu />
                        </div>
                    </div>

                </div>
            </header>

        </>
    )
}

export default Header