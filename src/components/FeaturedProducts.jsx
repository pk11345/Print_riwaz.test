import React from 'react'

function ProductCard({ image, title, price, oldPrice }) {
      return (
      <div className="bg-white rounded-2xl shadow-sm p-6 text-center">
      <div className="h-48 flex items-center justify-center">
      <img src={image} alt={title} className="max-h-60 object-contain" />
      </div>
      <h3 className="mt-4 font-semibold text-gray-800">{title}</h3>
      <div className="mt-3">
      <span className="text-red-500 font-semibold">₹{price}</span>
      {oldPrice && <span className="text-gray-400 line-through ml-3">₹{oldPrice}</span>}
      </div>
      </div>
      );
      }

const FeaturedProducts = () => {
    const items = [
        { image: "/Calendar-cuate.png", title: "Calendar Printing Design", price: 239.52, oldPrice: 362.0 },
        { image: "/icons8-tshirt-100.png", title: "Tshirt Printing", price: 239.52, oldPrice: 362.0 },
        { image: "/Credit card-rafiki.png", title: "Business Card Design", price: 239.52, oldPrice: 362.0 },
        { image: "/coffee cup-bro.png", title: "Coffees Mugs", price: 239.52, oldPrice: 362.0 },
        ];
  return (
   <>
   <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-8">
        <p className="text-sm text-gray-500">Featured Product</p>
        <h2 className="text-4xl font-extrabold text-gray-900">Featured Product</h2>
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">
        {items.map((it, idx) => (
        <ProductCard key={idx} image={it.image} title={it.title} price={it.price} oldPrice={it.oldPrice} />
        ))}
        </div>
        </section>
   </>
  )
}

export default FeaturedProducts