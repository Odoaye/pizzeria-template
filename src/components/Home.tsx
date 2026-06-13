'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Template1 from './Template1';
import Template2 from './Template2';
import Template3 from './Template3';
import Template4 from './Template4';
import TemplateSwitcher from './TemplateSwitcher';
import OrderModal from './OrderModal';
import { useOrderContext } from '@/context/OrderContext';

const templates = [
  { id: 1, component: Template1 },
  { id: 2, component: Template2 },
  { id: 3, component: Template3 },
  { id: 4, component: Template4 },
];

export default function Home() {
  const { activeTemplate } = useOrderContext();
  const ActiveComponent = templates.find((t) => t.id === activeTemplate)?.component || Template1;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTemplate}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-screen w-full"
        >
          <ActiveComponent />
        </motion.div>
      </AnimatePresence>
      <TemplateSwitcher />
      <OrderModal />
    </div>
  );
}
