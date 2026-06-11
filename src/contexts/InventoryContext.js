import { createContext } from 'react';

export const InventoryContext = createContext({
  items: [],
  addItem: () => {},
  updateItem: () => {},
  deleteItem: () => {},
});
