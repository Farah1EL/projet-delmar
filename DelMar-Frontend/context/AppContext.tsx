import React, { createContext, useContext, useMemo, useState } from 'react';
import { Dish } from '../data/dishes';

type CartLine = { dish: Dish; quantity: number };
type AppContextType = {
 cart: CartLine[]; favorites: number[]; addToCart: (dish: Dish) => void;
 toggleFavorite: (id: number) => void; cartCount: number; cartTotal: number;
};
const AppContext = createContext<AppContextType | null>(null);
export function AppProvider({children}:{children:React.ReactNode}) {
 const [cart,setCart] = useState<CartLine[]>([]);
 const [favorites,setFavorites] = useState<number[]>([]);
 const addToCart = (dish:Dish) => setCart(old => {
   const found = old.find(x => x.dish.id === dish.id);
   return found ? old.map(x => x.dish.id === dish.id ? {...x,quantity:x.quantity+1} : x) : [...old,{dish,quantity:1}];
 });
 const toggleFavorite = (id:number) => setFavorites(old => old.includes(id) ? old.filter(x=>x!==id) : [...old,id]);
 const value = useMemo(()=>({cart,favorites,addToCart,toggleFavorite,
   cartCount:cart.reduce((n,x)=>n+x.quantity,0),cartTotal:cart.reduce((n,x)=>n+x.quantity*x.dish.price,0)}),[cart,favorites]);
 return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
export function useApp() { const value=useContext(AppContext); if(!value) throw new Error('useApp must be used inside AppProvider'); return value; }
