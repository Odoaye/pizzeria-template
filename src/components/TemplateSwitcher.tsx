'use client';

import { useState } from 'react';
import { useOrderContext } from '@/context/OrderContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings2, X } from 'lucide-react';

const templates = [
  { id: 1, name: 'Naija Nights', desc: 'Dark Street Energy', colors: ['#0a0a0a', '#FF1A1A'] },
  { id: 2, name: 'Lagos Heat', desc: 'Afro-Urban Market', colors: ['#FFF8F0', '#D4622A'] },
  { id: 3, name: 'Crimson Clean', desc: 'Modern European', colors: ['#FFFFFF', '#E31E24'] },
  { id: 4, name: 'Abuja Luxe', desc: 'Premium Prestige', colors: ['#0D1B2A', '#D4A853'] },
];

export default function TemplateSwitcher() {
  const { activeTemplate, setActiveTemplate } = useOrderContext();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-[90] w-14 h-14 bg-gray-900 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform font-sans"
        aria-label="Switch Template"
      >
        <Settings2 size={24} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[95]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-white shadow-2xl z-[100] flex flex-col font-sans"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <h3 className="font-bold text-gray-900">Select Template</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 bg-white rounded-full text-gray-500 hover:text-gray-900 shadow-sm"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="p-6 space-y-4 overflow-y-auto flex-grow">
                {templates.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setActiveTemplate(t.id);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-4
                      ${activeTemplate === t.id
                        ? 'border-gray-900 bg-gray-50'
                        : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50 hover:scale-[1.02]'
                      }`}
                  >
                    <div className="flex -space-x-2">
                      <div className="w-6 h-6 rounded-full border-2 border-white" style={{ backgroundColor: t.colors[0] }} />
                      <div className="w-6 h-6 rounded-full border-2 border-white" style={{ backgroundColor: t.colors[1] }} />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">T{t.id}: {t.name}</div>
                      <div className="text-xs text-gray-500">{t.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
