'use client';

import { useState } from 'react';
import { menuItems } from './MenuData';
import { useOrderContext } from '@/context/OrderContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Home as HomeIcon, Menu as MenuIcon, Phone } from 'lucide-react';

export default function Template2() {
  const { setSelectedPizza } = useOrderContext();
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="bg-[#FFF8F0] text-[#2D2D2D] min-h-screen font-sans pb-24">
      {/* Top Header */}
      <header className="pt-12 pb-6 px-6 text-center">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-5xl font-extrabold tracking-tight text-[#D4622A] uppercase"
          style={{ letterSpacing: '0.1em' }}
        >
          XE Pizzeria
        </motion.h1>
        <p className="mt-2 text-[#008751] font-bold tracking-widest text-sm uppercase">Pizzeria 24/7</p>
      </header>

      <main className="px-4 md:px-8 max-w-4xl mx-auto space-y-16">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.section
              key="home"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-12"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl relative h-[400px]">
                <img src="/images/pizza-vibrant.png" alt="Vibrant Pizza" className="w-full h-full object-cover" />
                <div
                  className="absolute inset-0 flex items-end p-8"
                  style={{ background: 'linear-gradient(to top, rgba(212,98,42,0.8), transparent)' }}
                >
                  <h2 className="text-4xl font-bold text-white mb-2 leading-tight">
                    Taste the<br />Lagos Heat
                  </h2>
                </div>
              </div>

              <div className="bg-[#008751] text-white rounded-3xl p-8 text-center shadow-lg">
                <h3 className="text-2xl font-bold mb-4 mt-4">We dey for you, 24/7</h3>
                <p className="text-[#FFF8F0]/80">11 Tombia Street, Elechi, PH City. No sleeping on this fire.</p>
              </div>
            </motion.section>
          )}

          {activeTab === 'menu' && (
            <motion.section
              key="menu"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {menuItems.map((pizza, i) => (
                  <motion.div
                    key={pizza.id}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white rounded-3xl shadow-sm border-2 border-transparent hover:border-[#D4622A] transition-all duration-300 flex flex-col overflow-hidden"
                  >
                    <div className="relative h-[160px] overflow-hidden">
                      <img
                        src={pizza.image}
                        alt={pizza.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 right-3 bg-[#008751] text-white font-bold px-3 py-1 rounded-full text-xs shadow">
                        ₦{pizza.price.toLocaleString()}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold text-[#D4622A] mb-2">{pizza.name}</h3>
                      <p className="text-gray-600 text-sm mb-6 flex-grow">{pizza.description}</p>
                      <button
                        onClick={() => setSelectedPizza(pizza)}
                        className="w-full bg-[#D4622A] hover:bg-[#c25622] text-white font-bold py-4 rounded-xl transition-colors"
                      >
                        Add to Order
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {activeTab === 'contact' && (
            <motion.section
              key="contact"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="text-center space-y-8"
            >
              <div className="w-32 h-32 bg-[#D4622A] rounded-full mx-auto flex items-center justify-center text-white shadow-xl">
                <Phone size={48} />
              </div>
              <h2 className="text-4xl font-bold text-[#D4622A]">Holla Us</h2>
              <div className="text-lg space-y-2 font-medium">
                <p>11 Tombia Street</p>
                <p>Elechi, Port Harcourt</p>
                <p>Rivers State, Nigeria 500272</p>
              </div>
              <p className="text-[#008751] font-bold text-xl mt-8 bg-[#008751]/10 inline-block px-6 py-3 rounded-2xl">
                ALWAYS OPEN.
              </p>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-[#FFF8F0] px-6 py-4 flex justify-around items-center z-50 rounded-t-3xl shadow-lg">
        {[
          { key: 'home', label: 'Home', Icon: HomeIcon },
          { key: 'menu', label: 'Menu', Icon: MenuIcon },
          { key: 'contact', label: 'Contact', Icon: Phone },
        ].map(({ key, label, Icon }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex flex-col items-center gap-1 transition-colors ${activeTab === key ? 'text-[#D4622A]' : 'text-gray-400'}`}
          >
            <motion.div animate={activeTab === key ? { y: -4 } : { y: 0 }}>
              <Icon size={22} />
            </motion.div>
            <span className="text-xs font-bold uppercase">{label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
