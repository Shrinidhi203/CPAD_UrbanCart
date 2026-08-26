import React, { createContext, useState } from 'react';

export const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);

  const addOrder = (items, total, itemCount) => {
    const order = {
      id: Date.now(),
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        image_url: item.image_url,
        price: item.price,
        discount_percentage: item.discount_percentage || 0,
        quantity: item.quantity,
      })),
      total,
      itemCount,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      status: 'Confirmed',
    };
    setOrders((prev) => [order, ...prev]);
  };

  return (
    <OrderContext.Provider value={{ orders, addOrder }}>
      {children}
    </OrderContext.Provider>
  );
}
