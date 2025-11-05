import React from 'react'
import FeaturedGames from '../components/FeaturedGames'
import GamesCategories from '../components/GamesCategories'
import GamesAccessories from '../components/GamesAccessories'
import NewsLetter from '../components/NewsLetter'

const Home = () => {
  return (
    <>
    <FeaturedGames/>
    <GamesCategories/>
    <GamesAccessories/>
    <NewsLetter/>
    </>
  )
}

export default Home