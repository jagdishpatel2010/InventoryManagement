import React, { useMemo, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './src/navigation/RootNavigator';
import { InventoryContext } from './src/contexts/InventoryContext';

const initialInventory = [
  {
    id: '1',
    name: 'Office Chair',
    quantity: 8,
    description: 'Comfortable seating for desks.',
  },
  {
    id: '2',
    name: 'Notebook Pack',
    quantity: 24,
    description: 'Spiral notebooks for meetings.',
  },
  {
    id: '3',
    name: 'Printer Ink',
    quantity: 6,
    description: 'Black ink cartridges in stock.',
  },
];

export default function App() {
  const [items, setItems] = useState(initialInventory);

  const inventoryValue = useMemo(
    () => ({
      items,
      addItem: item => {
        setItems(prev => [
          ...prev,
          {
            ...item,
            id: Date.now().toString(),
          },
        ]);
      },
      updateItem: (id, updates) => {
        setItems(prev => prev.map(item => (item.id === id ? { ...item, ...updates } : item)));
      },
      deleteItem: id => {
        setItems(prev => prev.filter(item => item.id !== id));
      },
    }),
    [items]
  );

  return (
    <InventoryContext.Provider value={inventoryValue}>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </InventoryContext.Provider>
  );
}
