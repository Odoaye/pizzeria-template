'use client';

import { useState } from 'react';
import { menuItems } from './MenuData';
import { useOrderContext } from '@/context/OrderContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, UtensilsCrossed, MapPin } from 'lucide-react';

export default function Template4() {
  const { setSelectedPizza } = useOrderContext();
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="bg-[#0D1B2A] text-[#F0EBE3] min-h-screen font-serif pb-28">
      <main>
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.section
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="min-h-screen relative flex flex-col justify-center px-8 md:px-16 pb-20"
            >
              <div className="absolute inset-0 z-0">
                <img src="/images/pizza-dark.png" alt="Luxe Pizza" className="w-full h-full object-cover opacity-30" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #0D1B2A, rgba(13,27,42,0.8) 40%, rgba(13,27,42,0.4))' }} />
              </div>

              <div className="relative z-10 max-w-3xl">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 1 }}
                >
                  <p className="text-[#D4A853] tracking-[0.3em] uppercase text-sm mb-6 font-sans">Est. 24/7</p>
                  <h1 className="text-6xl md:text-8xl font-normal leading-tight mb-8">
                    Elevated dining.<br />
                    <span className="italic text-[#D4A853]">Any hour.</span>
                  </h1>
                  <p className="text-lg md:text-xl text-[#F0EBE3]/70 font-sans font-light max-w-lg mb-12 leading-relaxed">
                    A refined pizza experience for those who demand excellence, even at midnight. Welcome to XE.
                  </p>
                  <button
                    onClick={() => setActiveTab('menu')}
                    className="border border-[#D4A853] text-[#D4A853] px-10 py-4 font-sans tracking-widest text-sm uppercase hover:bg-[#D4A853] hover:text-[#0D1B2A] transition-all duration-500"
                  >
                    View Selection
                  </button>
                </motion.div>
              </div>
            </motion.section>
          )}

          {activeTab === 'menu' && (
            <motion.section
              key="menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="pt-24 px-6 md:px-16 max-w-5xl mx-auto"
            >
              <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-normal text-[#D4A853] italic mb-6">Culinary Collection</h2>
                <div className="w-12 h-px bg-[#D4A853] mx-auto opacity-50" />
              </div>

              <div className="space-y-8">
                {menuItems.map((pizza, i) => (
                  <motion.div
                    key={pizza.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="group flex gap-6 items-center pb-8 border-b border-[#F0EBE3]/10"
                  >
                    <div className="shrink-0 w-[90px] h-[90px] md:w-[110px] md:h-[110px] rounded-sm overflow-hidden">
                      <img
                        src={pizza.image}
                        alt={pizza.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex items-baseline gap-4 mb-2">
                        <h3 className="text-xl md:text-2xl font-normal truncate">{pizza.name}</h3>
                        <span className="text-[#D4A853] font-sans text-sm tracking-widest shrink-0">
                          ₦{pizza.price.toLocaleString()}
                        </span>
                      </div>
                      <p className="text-[#F0EBE3]/60 font-sans font-light leading-relaxed text-sm line-clamp-2">
                        {pizza.description}
                      </p>
                    </div>
                    <button
                      onClick={() => setSelectedPizza(pizza)}
                      className="shrink-0 font-sans text-xs tracking-[0.2em] uppercase text-[#D4A853] border border-[#D4A853]/30 hover:border-[#D4A853] px-4 py-2 transition-all hover:bg-[#D4A853]/10"
                    >
                      Select
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {activeTab === 'find' && (
            <motion.section
              key="find"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="pt-32 px-6 md:px-16 max-w-4xl mx-auto text-center"
            >
              <h2 className="text-4xl md:text-5xl font-normal text-[#D4A853] italic mb-16">The Sanctuary</h2>
              <div className="border border-[#2D6A6A]/20 p-12 md:p-20 rounded-sm" style={{ backgroundColor: 'rgba(45,106,106,0.1)' }}>
                <h3 className="text-2xl mb-8 font-normal tracking-wide">Pizzeria 24/7</h3>
                <div className="font-sans font-light text-[#F0EBE3]/70 space-y-4 tracking-wider">
                  <p>11 Tombia Street</p>
                  <p>Elechi, Port Harcourt</p>
                  <p>Rivers State, Nigeria 500272</p>
                </div>
                <div className="mt-16 pt-12 border-t border-[#F0EBE3]/10">
                  <p className="text-[#D4A853] font-sans text-sm tracking-widest uppercase">Hours of Operation</p>
                  <p className="mt-4 font-light text-xl">Always Open</p>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Elegant Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 backdrop-blur-xl border-t border-[#F0EBE3]/5 px-8 py-5 flex justify-center gap-16 md:gap-32 z-50" style={{ backgroundColor: 'rgba(13,27,42,0.95)' }}>
        {[
          { key: 'home', label: 'Origin', Icon: Compass },
          { key: 'menu', label: 'Menu', Icon: UtensilsCrossed },
          { key: 'find', label: 'Locale', Icon: MapPin },
        ].map(({ key, label, Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex flex-col items-center gap-2 transition-all duration-500 ${activeTab === key ? 'text-[#D4A853] opacity-100' : 'text-[#F0EBE3] opacity-40 hover:opacity-70'}`}
          >
            <Icon size={20} strokeWidth={1.5} />
            <span className="font-sans text-[10px] tracking-[0.2em] uppercase">{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
