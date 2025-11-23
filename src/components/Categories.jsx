import React from 'react';

const Categories = () => {
  const cats = [
    { title: "Bag & Clothing", subtitle: "108 Product", image: "/bags and clothing.png" },
    { title: "Brochure Design", subtitle: "54 Product", image: "/Brochcure design.png" },
    { title: "Business Card", subtitle: "312 Product", image: "/business card.png" },
    { title: "Labels Rolls", subtitle: "76 Product", image: "/Labels Rolls.png" },
  ];

  return (
    <>
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-6">

          {/* Section Title */}
          <div className="text-center mb-8">
            <p className="text-sm text-gray-500">Category Product</p>
            <h2 className="text-3xl font-extrabold text-gray-900">Product Categories</h2>
          </div>

          
          <div className="flex flex-col gap-6">
            {cats.map((c, i) => (
              <div 
                key={i} 
                className="bg-white rounded-2xl p-6 shadow-sm flex flex-col md:flex-row 
                items-center justify-center md:justify-around gap-6  
                           hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
              >
                
                
                <img 
                  src={c.image} 
                  alt={c.title} 
                  className="w-[400px] h-[400px] rounded-2xl object-cover 
                             transition-transform duration-300 "
                />

               
                <div className="flex flex-col justify-center">
                  <h3 className="font-bold text-3xl">{c.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{c.subtitle}</p>

                  <button className="mt-4 rounded-full border px-5 py-2 text-sm w-fit
                                     hover:bg-black hover:text-white transition">
                    Shop Now
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
};

export default Categories;
