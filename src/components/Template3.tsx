'use client';

import { motion } from 'framer-motion';
import { menuItems } from './MenuData';
import { useOrderContext } from '@/context/OrderContext';

export default function Template3() {
  const { setSelectedPizza } = useOrderContext();

  return (
    <div className="bg-[#FFFFFF] text-[#1A1A1A] min-h-screen font-sans">
      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#E31E24] rounded-sm" style={{ transform: 'rotate(45deg)' }} />
            <span className="text-xl font-bold tracking-tight ml-2">XE Pizzeria</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {['Menu', 'About'].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                className="text-sm font-medium hover:text-[#E31E24] transition-colors relative group"
              >
                {label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#E31E24] transition-all group-hover:w-full" />
              </a>
            ))}
          </div>
          <a
            href="#menu"
            className="bg-[#E31E24] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-red-700 transition-colors shadow-lg"
            style={{ boxShadow: '0 4px 14px rgba(227,30,36,0.3)' }}
          >
            Order
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-16 pb-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-bold tracking-tight leading-tight"
            >
              Crafted with <span className="text-[#E31E24]">passion</span>.<br />Served 24/7.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-500 max-w-md leading-relaxed"
            >
              Experience the perfect blend of premium ingredients and timeless recipes. Located in the heart of Port Harcourt.
            </motion.p>
            <motion.a
              href="#menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="inline-flex items-center gap-2 text-[#E31E24] font-medium hover:gap-4 transition-all"
            >
              Explore our menu
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </motion.a>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-[2rem] overflow-hidden shadow-2xl">
              <img src="/images/pizza-clean.png" alt="Premium Pizza" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
              <p className="text-sm text-gray-500 font-medium">Always Open</p>
              <p className="text-xl font-bold mt-1">24 Hours</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Grid */}
      <section id="menu" className="py-24 bg-[#F5F5F5] px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold tracking-tight">Our Selection</h2>
            <p className="text-gray-500">Carefully curated, perfectly baked.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((pizza, i) => (
              <motion.div
                key={pizza.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow group flex flex-col overflow-hidden"
              >
                <div className="relative h-[180px] overflow-hidden">
                  <img
                    src={pizza.image}
                    alt={pizza.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-grow">
                      <h3 className="text-lg font-bold mb-1">{pizza.name}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{pizza.description}</p>
                    </div>
                    <span className="text-[#E31E24] font-bold text-sm ml-3 shrink-0">₦{pizza.price.toLocaleString()}</span>
                  </div>
                  <button
                    onClick={() => setSelectedPizza(pizza)}
                    className="w-full mt-4 py-3 px-4 rounded-xl border border-gray-200 text-sm font-medium group-hover:bg-[#E31E24] group-hover:text-white group-hover:border-transparent transition-all duration-300"
                  >
                    Add to order
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="py-20 px-6 border-t border-gray-100">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-[#E31E24] rounded-sm" style={{ transform: 'rotate(45deg)' }} />
              <span className="text-lg font-bold tracking-tight ml-2">XE Pizzeria</span>
            </div>
            <p className="text-gray-500 text-sm">
              Premium fast-casual pizza experience. Open whenever you&apos;re hungry.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Location</h4>
            <address className="not-italic text-sm text-gray-500 space-y-2">
              <p>11 Tombia Street, Elechi</p>
              <p>Port Harcourt, Rivers State</p>
              <p>Nigeria 500272</p>
            </address>
          </div>
          <div>
            <h4 className="font-bold mb-6">Hours</h4>
            <div className="text-sm text-gray-500 space-y-2">
              <p className="flex justify-between">
                <span>Monday – Sunday</span>
                <span className="font-medium text-[#1A1A1A]">24 Hours</span>
              </p>
              <p className="text-[#E31E24] font-medium pt-2">Never closed.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
