'use client';

import { useState, useEffect } from 'react';
import { useOrderContext } from '@/context/OrderContext';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus } from 'lucide-react';

export default function OrderModal() {
  const { selectedPizza, setSelectedPizza, orderState, setOrderState } = useOrderContext();
  const [quantity, setQuantity] = useState(1);
  const [address, setAddress] = useState(orderState.address);
  const [phone, setPhone] = useState(orderState.phone);
  const [notes, setNotes] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (selectedPizza) {
      setAddress(orderState.address);
      setPhone(orderState.phone);
      setQuantity(1);
      setNotes('');
      setIsSuccess(false);
    }
  }, [selectedPizza, orderState]);

  if (!selectedPizza) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderState({ address, phone });
    setIsSuccess(true);
    setTimeout(() => {
      setSelectedPizza(null);
      setIsSuccess(false);
    }, 3000);
  };

  return (
    <AnimatePresence>
      {selectedPizza && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => !isSuccess && setSelectedPizza(null)}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white text-gray-900 rounded-2xl shadow-2xl overflow-hidden font-sans"
          >
            {isSuccess ? (
              <div className="p-12 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">Order Confirmed!</h3>
                <p className="text-gray-500 mb-6">
                  Your order for {quantity}x {selectedPizza.name} has been placed.
                </p>
                <p className="text-sm bg-gray-50 p-4 rounded-lg w-full">
                  We&apos;ll call <span className="font-bold">{phone}</span> shortly to confirm delivery.
                </p>
              </div>
            ) : (
              <>
                <div className="bg-gray-50 p-6 border-b border-gray-100 flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedPizza.name}</h2>
                    <p className="text-xl font-medium text-gray-500 mt-1">
                      ₦{(selectedPizza.price * quantity).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedPizza(null)}
                    className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-200 rounded-full transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-600"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="text-xl font-semibold w-8 text-center">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-600"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                      <input
                        required
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="11 Tombia Street..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-shadow bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="080..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-shadow bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Special Instructions (Optional)
                      </label>
                      <textarea
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Extra spicy, no onions..."
                        rows={2}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition-shadow bg-white resize-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gray-900 hover:bg-black text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-gray-900/20"
                  >
                    Place Order (₦{(selectedPizza.price * quantity).toLocaleString()})
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
