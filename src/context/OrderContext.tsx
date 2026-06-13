'use client';

import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Pizza } from '../components/MenuData';

interface OrderState {
  address: string;
  phone: string;
}

interface OrderContextType {
  orderState: OrderState;
  setOrderState: React.Dispatch<React.SetStateAction<OrderState>>;
  selectedPizza: Pizza | null;
  setSelectedPizza: (pizza: Pizza | null) => void;
  activeTemplate: number;
  setActiveTemplate: (id: number) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider = ({ children }: { children: ReactNode }) => {
  const [orderState, setOrderState] = useState<OrderState>({ address: '', phone: '' });
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);
  const [activeTemplate, setActiveTemplate] = useState<number>(1);

  return (
    <OrderContext.Provider
      value={{ orderState, setOrderState, selectedPizza, setSelectedPizza, activeTemplate, setActiveTemplate }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrderContext = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrderContext must be used within an OrderProvider');
  }
  return context;
};
