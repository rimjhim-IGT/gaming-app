
import { gamesAccessoriesData } from '../data/gamesAccessoriesData'
import PaginationList from './PaginationList';
import SearchAndFilter from './SearchAndFilter';

const categories = [
    "mouse",
    "keyboard",
    "gaming headset",
    "gaming controller",
    "monitor",
    "chair",
    "speakers",
    "webcam",
    "joystick",
    "glasses",
    "vr headset",
    "router",
    "microphone",
    "cable management",
    "surge protector",
];
const GamesAccessories = () => {
    return (
        <section>
            <div className='bg-GamesAccessoriesBg md:py-16'>
                <div className='container'>
                    <SearchAndFilter categories={categories} selectedaccessory={"Action"} mainHeading={"GamesAccessories"} subHeading={"Level Up Your Game - Must-Have Gaming Accessories for Every Player!"} />
                    <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5'>
                        {gamesAccessoriesData.map((accessory) => (
                            <div key={accessory.id} className='overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer'>
                                <img src={accessory.image} alt={accessory.image} className='w-full h-auto rounded-2xl ' />
                                <div className='p-2.5'>
                                    <h3 className='text-lg font-bold  mb-2 font-montserrat truncate'>{accessory.title}</h3>
                                    <p className='text-light text-xs font-medium mb-5 font-poppins'>{accessory.description}</p>
                                    <div className='flex justify-between items-center'>
                                        <span className='text-black1'>$ {accessory.price}</span>
                                        <button className=' text-dark border border-dark px-2.5 py-2 rounded-lg hover:font-bold transition-all duration-300 font-montserrat text-sm font-semibold'>Buy Now</button>
                                    </div>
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

export default GamesAccessories