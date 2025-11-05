import React, { useState } from 'react'

const PaginationList = () => {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = 6

    const handleClick = (page) => {
        setCurrentPage(page);
    };

    const handleNext = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const handlePrev = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    return (
        <div className="flex flex-col-reverse md:flex-row items-center justify-center  bg-primary text-white py-8 gap-6">
            <div className='flex items-center gap-2 md:gap-6'>

                <button
                    onClick={handlePrev}
                    disabled={currentPage === 1}
                    className={`px-3 md:px-5 py-1.5 md:py-2.5 text-sm md:text-base rounded-md md:rounded-xl border uppercase font-montserrat ${currentPage === 1
                        ? " cursor-not-allowed"
                        : "bg-accentLightYellow hover:bg-accentYellow text-black hover:text-white font-bold border-accentLightYellow shadow-md"
                        }`}
                >
                    Previous
                </button>
                <button
                    onClick={handleNext}
                    disabled={currentPage === totalPages}
                    className={`px-3 md:px-5 py-1.5 md:py-2.5 text-sm md:text-base rounded-md md:rounded-xl border uppercase font-montserrat ${currentPage === totalPages
                        ? "cursor-not-allowed"
                        : "bg-accentLightYellow hover:bg-accentYellow text-black hover:text-white font-bold border-accentLightYellow shadow-md"
                        }`}
                >
                    Next
                </button>
            </div>

            <div className="flex items-center gap-3">
                {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                        key={index + 1}
                        onClick={() => handleClick(index + 1)}
                        className={`w-8 h-8 rounded-md font-bold font-poppins text-black ${currentPage === index + 1
                            ? "bg-[#D9D9D9]"
                            : "bg-[#D9D9D9] opacity-40 hover:opacity-80"
                            }`}
                    >
                        {index + 1}
                    </button>
                ))}
            </div>


        </div>
    )
}

export default PaginationList