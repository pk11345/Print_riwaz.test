import React from 'react';

const Hero = () => {
  return (
    <>
      <section className="relative overflow-hidden ">
        <video
          src="/hero vid.mp4"
          autoPlay
          loop
          muted
          className="absolute inset-0 w-full h-full object-cover "
        />

        <div className="absolute inset-0 bg-black/20"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 
                        grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">

          {/* LEFT TEXT SECTION */}
          <div className="text-center z-20 lg:text-left ">
            <p className="text-xs sm:text-sm text-white/80">2025 Trending</p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
                           font-extrabold text-white leading-tight mt-2 sm:mt-4">
              Package Print
              <br /> & Clothing
            </h1>

            <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-center 
                            lg:items-start justify-center lg:justify-start gap-4">

              {/* Price */}
              <div className="flex items-center gap-2">
                <div className="text-sm font-semibold text-black/80">From</div>
                <div className="text-xl sm:text-2xl text-black font-bold">
                  ₹99 <span className="line-through text-white/70 ml-2">₹174</span>
                </div>
              </div>

              {/* Button */}
              <button className="bg-white rounded-full py-2 px-6 sm:px-8 font-semibold shadow">
                Shop Now
              </button>
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="relative mt-6 lg:mt-0 flex justify-center hover:animate-bounce">
            <img
              src="/hero img.png"
              alt="hero"
              className="mx-auto max-w-full 
                         h-[250px] sm:h-[350px] md:h-[450px] lg:h-[600px] 
                         object-contain"
            />
            
          </div>

        </div>
      </section>
    </>
  );
};

export default Hero;
