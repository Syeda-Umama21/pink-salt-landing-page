import React from 'react'
import Hero from './components/Hero'
import Cards from './components/Cards'
import Banner from './components/Banner'
import Testimonial from './components/Testmonial'
import BlogSection from './components/BlogSection'


const page = () => {
  return (
    <div>
      <Hero/>
      <Cards/>
      <Banner/>
      <BlogSection/>
      <Testimonial/>
    </div>
  )
}

export default page
