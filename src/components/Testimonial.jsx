import React from 'react'

const Testimonial = () => {
  return (
    <>
    <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="flex justify-center">
        <img src="/Logo.png" alt="testimonial" className="w-60 h-60 object-contain" />
        </div>
        <div>
        <p className="text-lg text-gray-700 italic">
        “At PrintRiwaz, we believe in combining tradition with creativity. Our mission is to provide high-quality printing solutions that reflect your values. Every design tells a story, and we make sure it's told beautifully.”
        </p>
        <p className="mt-4 text-lg font-semibold">"Jaha Print Hi Riwaz Haa"</p>
        <p className="mt-4 font-bold text-gray-700">MISS. SARITA</p>
        <div className="flex mt-3 text-yellow-400 text-xl">★★★★★</div>
        </div>
        </div>
        </section>
    </>
  )
}

export default Testimonial