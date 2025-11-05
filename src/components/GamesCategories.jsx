import { gamesData } from '../data/gamesData'
import SearchAndFilter from './SearchAndFilter';
import PaginationList from './PaginationList';

const categories = [
    "Puzzles",
    "Epic RPGs",
    "Action",
    "Strategy",
    "Simulation",
    "Classic Retro",
    "Racing",
    "Sports",
    "Adventure",
    "Multiplayer Mayhem",
    "Immersive VR Experiences",
];
const GamesCategories = () => {

    return (
        <section>
            <div className='bg-gamesCategoriesBg md:py-16'>
                <div className='container'>
                    <SearchAndFilter categories={categories} selectedCategory={"Action"} mainHeading={"GAMES CATEGORIES"} subHeading={"GameQuest – Discover, Play, and Conquer the best games of the decade!"} />
                    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5'>
                        {gamesData.map((category) => (
                            <div key={category.id} className='overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer'>
                                <img src={category.image} alt={category.image} className='w-full h-auto' />
                                <div className='py-2.5 md:mb-5'>
                                    <h3 className='text-xl font-bold  mb-2 font-montserrat'>{category.title}</h3>
                                    <p className='text-light text-xs font-medium mb-2 font-poppins'>{category.description}</p>
                                    <button className=' text-accentYellow rounded-lg hover:font-bold transition-all duration-300 font-montserrat text-sm font-semibold'>know more</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <PaginationList />
        </section>
    )
}

export default GamesCategories