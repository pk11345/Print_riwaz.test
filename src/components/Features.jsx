import React from 'react'
import { GiLindenLeaf } from "react-icons/gi";
import { FaShippingFast } from "react-icons/fa";
import { MdLocalPrintshop } from "react-icons/md";
import { BsBoxSeamFill } from "react-icons/bs";
import { VscServerProcess } from "react-icons/vsc";

function FeatureCard({ icon, title, subtitle }) {
return (
<div className="text-center p-6">
<div className="mx-auto w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow">
{icon}
</div>
<h4 className="mt-4 font-semibold text-gray-800">{title}</h4>
<p className="text-sm text-gray-500 mt-1">{subtitle}</p>
</div>
);
}

const Features = () => {
  return (
    <>
    <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6">
        <FeatureCard icon={<GiLindenLeaf className='text-green-400 text-3xl'/>} 
        title="Certified Print Shop" subtitle="100% Authentic" />

        <FeatureCard icon={<FaShippingFast className='text-green-400 text-3xl'/>}
         title="Fast Delivery" 
          subtitle="From 10 Working Days" />

        <FeatureCard icon={< MdLocalPrintshop  className='text-green-400 text-3xl'/>} 
          title="Well-Founded" subtitle="Top - Service" />

        <FeatureCard icon={<BsBoxSeamFill  className='text-green-400 text-3xl'/>}
         title="Flexible Orders" 
          subtitle="Module" />

        <FeatureCard icon={<VscServerProcess className='text-green-400 text-3xl' />} 
        title="Simple & Digital" 
        subtitle="Process" />
        </div>
        </section>
    </>
  )
}

export default Features