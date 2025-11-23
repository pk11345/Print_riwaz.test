import React from 'react'

const Footer = () => {
  return (
    <>
    <footer className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
        <img src="/Main Logo.png" className="h-12 mb-4" />
        <p className="text-gray-600 text-sm">
        Corporate clients and leisure travelers have been relying on Print Riwaz for
        high-quality and reliable printing services.
        </p>
        <div className="mt-4 flex items-center bg-gray-100 rounded-full p-2">
        <input type="text" placeholder="Email Address" className="bg-transparent flex-1 px-3 py-2 focus:outline-none" />
        <button className="bg-purple-600 text-white rounded-full px-4 py-2">→</button>
        </div>
        </div>


        <div>
        <h3 className="font-semibold mb-4">Our Office</h3>
        <ul className="text-gray-600 text-sm space-y-2">
        <li>Service</li>
        <li>Contact</li>
        <li>About us</li>
        </ul>
        </div>


        <div>
        <h3 className="font-semibold mb-4">Find It Fast</h3>
        <ul className="text-gray-600 text-sm space-y-2">
        <li>Check Cart</li>
        <li>Shopping</li>
        <li>Blogs</li>
        </ul>
        </div>


        <div>
        <h3 className="font-semibold mb-4">We Accepted:</h3>
        <img src="/Main Logo.png" className="h-10 object-contain" />
        </div>
        </div>
        </div>
        </footer>
    </>
  )
}

export default Footer