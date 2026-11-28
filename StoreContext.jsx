import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api, getToken, setToken } from "../services/api";

const StoreContext = createContext(null);
const CART_KEY = "mercado_livre_cart_v1";

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || "[]"); } catch { return []; }
  });
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(Boolean(getToken()));

  useEffect(() => { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }, [cart]);

  useEffect(() => {
    if (!getToken()) return;
    api.me().then(setUser).catch(() => { setToken(null); setUser(null); }).finally(() => setAuthLoading(false));
  }, []);

  const addToCart = (product, quantity = 1) => {
    setCart(current => {
      const found = current.find(item => item.id === product.id);
      if (found) return current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      return [...current, {
        id: product.id, slug: product.slug, name: product.name, price: Number(product.price),
        image: product.image_url || product.image || null, supplierName: product.supplier?.name || null,
        quantity
      }];
    });
  };
  const updateQuantity = (id, quantity) => setCart(current =>
    quantity < 1 ? current.filter(item => item.id !== id) :
    current.map(item => item.id === id ? { ...item, quantity } : item)
  );
  const removeFromCart = id => setCart(current => current.filter(item => item.id !== id));
  const clearCart = () => setCart([]);
  const signOut = () => { setToken(null); setUser(null); };

  const value = useMemo(() => ({
    cart, addToCart, updateQuantity, removeFromCart, clearCart,
    cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    user, setUser, signOut, authLoading
  }), [cart, user, authLoading]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export const useStore = () => useContext(StoreContext);