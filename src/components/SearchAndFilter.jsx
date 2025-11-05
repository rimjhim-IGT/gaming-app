import React, { useState } from 'react'

const SearchAndFilter = ({ categories, mainHeading, subHeading, selectedCategory }) => {
    const [activeCategory, setActiveCategory] = useState(selectedCategory || categories[0]);
    const [searchTerm, setSearchTerm] = useState("");

    const handleCategoryClick = (category) => {
        setActiveCategory(category);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        console.log("Search", searchTerm);
    };

    return (
        <div className="pb-8 md:pb-10 bg-white text-center">
            <h2 className="text-2xl md:text-[32px] font-montserrat font-bold text-black1 mb-2.5"  data-aos="zoom-in-up">
                {mainHeading}
            </h2>
            <p className="text-light mb-8 text-base  md:text-xl font-medium font-poppins" data-aos="zoom-in-up">
                {subHeading}
            </p>

            <div className="flex flex-wrap justify-center gap-2 mb-8 max-w-[983px] mx-auto">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => handleCategoryClick(category)}
                        className={`px-3 md:px-5 py-2 border rounded-lg text-xs md:text-sm font-montserrat font-semibold transition-all duration-200
              ${activeCategory === category
                                ? "bg-accentLightYellow text-white border-accent shadow-xl"
                                : "border-accent text-dark hover:bg-accent hover:border-accent hover:text-dark"
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <form
                onSubmit={handleSearch}
                className="flex justify-center items-center gap-3.5 max-w-md mx-auto"
            >
                <div className="flex items-center border border-black rounded-lg md:rounded-xl overflow-hidden w-full ps-4 max-w-[329px]">
                    <img src="/images/search-icon.png" alt="search icon" className='h-4 w-4 min-w-4' />
                    <input
                        type="text"
                        placeholder="SEARCH FOR GAMES"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="px-4 py-2 md:py-3 w-full outline-none  text-black1 placeholder:text-sm font-montserrat font-medium placeholder:text-black1 placeholder:font-montserrat placeholder:font-medium"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-[#6C73F3] hover:bg-secondary text-white px-5 py-2 md:py-3 rounded-lg font-montserrat font-semibold transition-colors duration-200"
                >
                    Search
                </button>
            </form>
        </div>
    );

}

export default SearchAndFilter


