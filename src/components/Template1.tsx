'use client';

import { motion } from 'framer-motion';
import { menuItems } from './MenuData';
import { useOrderContext } from '@/context/OrderContext';

export default function Template1() {
  const { setSelectedPizza } = useOrderContext();

  return (
    <div className="bg-[#0a0a0a] text-white min-h-screen font-sans pb-16">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-black tracking-tighter">
          <span className="text-[#FF1A1A]">XE</span> PIZZERIA
        </div>
        <div className="hidden md:flex gap-8 font-bold text-sm tracking-widest uppercase">
          <a href="#menu" className="hover:text-[#FF1A1A] transition-colors">Menu</a>
          <a href="#order" className="hover:text-[#FF1A1A] transition-colors">Order</a>
          <a href="#location" className="hover:text-[#FF1A1A] transition-colors">Location</a>
        </div>
        <button
          onClick={() => setSelectedPizza(menuItems[0])}
          className="bg-[#FF1A1A] text-white px-6 py-2 rounded font-bold uppercase tracking-wider hover:bg-[#CC0000] transition-colors"
        >
          Order Now
        </button>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 md:px-12 flex flex-col items-center justify-center min-h-[80vh] relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/pizza-dark.png" alt="Hot pizza" className="w-full h-full object-cover opacity-40 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
        </div>
        <div className="z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-[15vw] leading-none font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500"
            style={{ textShadow: '0 0 30px rgba(255,26,26,0.3)' }}
          >
            FIRE.
          </motion.div>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6"
          >
            <span className="bg-[#FF1A1A] text-white px-4 py-2 font-black text-2xl tracking-widest uppercase inline-block" style={{ transform: 'rotate(2deg)' }}>
              Open 24/7
            </span>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-gray-400 max-w-md text-lg"
          >
            Raw Lagos street energy meets Italian indulgence. We never sleep.
          </motion.p>
        </div>
      </section>

      {/* Menu */}
      <section id="menu" className="py-20 pl-6 md:pl-12">
        <h2 className="text-5xl font-black tracking-tighter mb-12 uppercase border-l-4 border-[#FF1A1A] pl-6">
          The Menu
        </h2>
        <div className="flex overflow-x-auto gap-6 pb-12 pr-6 snap-x hide-scrollbar">
          {menuItems.map((pizza, i) => (
            <motion.div
              key={pizza.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="snap-start shrink-0 w-[280px] md:w-[320px] bg-[#141414] border border-white/5 flex flex-col group hover:border-[#FF1A1A]/50 transition-all duration-300 overflow-hidden"
              style={{ boxShadow: '0 0 0 0 rgba(255,26,26,0)' }}
              whileHover={{ boxShadow: '0 0 30px rgba(255,26,26,0.15)' }}
            >
              <div className="relative h-[180px] overflow-hidden">
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-black tracking-tight mb-2 group-hover:text-[#FF1A1A] transition-colors">
                  {pizza.name}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">{pizza.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xl font-bold font-mono text-[#FF1A1A]">₦{pizza.price.toLocaleString()}</span>
                  <button
                    onClick={() => setSelectedPizza(pizza)}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#FF1A1A] transition-colors"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Location */}
      <section id="location" className="py-20 px-6 md:px-12 border-t border-white/10">
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <h2 className="text-4xl font-black mb-6 uppercase">Find Us</h2>
            <div className="space-y-4 text-gray-400 text-lg">
              <p className="text-white font-bold">11 Tombia Street, Elechi</p>
              <p>Port Harcourt, Rivers State</p>
              <p>Nigeria 500272</p>
            </div>
          </div>
          <div className="bg-[#141414] p-8 border border-white/5 flex flex-col justify-center items-center text-center">
            <h3 className="text-3xl font-black text-[#FF1A1A] mb-4">WE NEVER CLOSE</h3>
            <p className="text-gray-400">24 hours a day. 7 days a week. 365 days a year.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
