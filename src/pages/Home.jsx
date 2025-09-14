import React from 'react'
import Nav from '../componends/Nav'
import Hero from '../componends/Hero'
import Price from '../componends/Price'
import Custom from '../componends/Custom'
import PrisePlan from '../componends/PrisePlan'
import Footer from '../componends/Footer'
const Home = () => {
  return (
    <div>
      <Nav/>
      <Hero/>
      <Price/>
      <PrisePlan/>
      <Custom/>
      <Footer/>
    </div>
  )
}

export default Home
