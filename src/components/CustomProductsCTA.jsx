import React from 'react'

const CustomProductsCTA = () => {
  return (
    <>
    <section className="py-20 bg-gradient-to-r from-purple-500 to-pink-500 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center px-6 gap-10">
        <div>
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
        Ready To Create Some
        <br /> Custom Products?
        </h2>
        <button className="mt-8 bg-white text-purple-700 font-semibold py-3 px-8 rounded-full shadow">
        Explore More
        </button>
        </div>
        <div className="flex justify-center">
        <img src="/Custom.png" alt="cta" className="max-h-96 rounded-[50%] object-contain" />
        </div>
        </div>
        </section>
    </>
  )
}

export default CustomProductsCTA