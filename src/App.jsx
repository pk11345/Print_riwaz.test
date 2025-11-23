import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import FeaturedProducts from './components/FeaturedProducts'
import Categories from './components/Categories'
import Testimonial from './components/Testimonial'
import Footer from './components/Footer'
import CustomProductsCTA from './components/CustomProductsCTA'
import Loader from './components/Loader'

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);

  return (
    <>
    
    <div className=" text-gray-900">
      {loading ? <Loader/> :
      <>
       <Navbar/>
        <Hero/>
        <Features/>
        <FeaturedProducts/>
        
        <Categories/>
        
        <Testimonial/>
        <CustomProductsCTA/>
        <Footer/>
        <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Print Riwaz — UI created with React + Tailwind
        </div>
        </footer>
      </>
      }
       


        
        </div>
    </>
  )
}

export default App