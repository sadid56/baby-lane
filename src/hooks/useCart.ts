"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useToast } from "@/context/toast-context";

const CART_KEY = "cart";
const EMPTY_CART: CartItem[] = [];

export interface CartItem {
  id: string;
  title: string;
  price: string | number;
  discountPrice?: string | number | null;
  images: string[];
  slug: string;
  qty: number;
}

let cachedRaw: string | null = null;
let cachedCart: CartItem[] = EMPTY_CART;

function readCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_CART;
  const raw = localStorage.getItem(CART_KEY);
  if (!raw) {
    cachedRaw = null;
    cachedCart = EMPTY_CART;
    return EMPTY_CART;
  }
  if (raw === cachedRaw) {
    return cachedCart;
  }
  try {
    cachedRaw = raw;
    cachedCart = JSON.parse(raw) as CartItem[];
    return cachedCart;
  } catch (e) {
    console.error("Failed to parse cart", e);
    cachedRaw = raw;
    cachedCart = EMPTY_CART;
    return EMPTY_CART;
  }
}

function subscribeCart(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

const subscribeNoop = () => () => {};
const getServerCart = () => EMPTY_CART;
const getClientLoaded = () => true;
const getServerLoaded = () => false;

export function useCart() {
  const toast = useToast();
  const cart = useSyncExternalStore(subscribeCart, readCartSnapshot, getServerCart);
  const isLoaded = useSyncExternalStore(subscribeNoop, getClientLoaded, getServerLoaded);

  const saveCart = useCallback((newCart: CartItem[]) => {
    localStorage.setItem(CART_KEY, JSON.stringify(newCart));
    window.dispatchEvent(new Event("storage"));
  }, []);

  const addItem = useCallback(
    (item: Omit<CartItem, "qty">, qty = 1) => {
      if (cart.some((i) => i.id === item.id)) {
        toast.error(`${item.title} is already in the cart`);
        return;
      }
      saveCart([...cart, { ...item, qty }]);
      toast.success(`${item.title} added to cart!`);
    },
    [cart, saveCart, toast],
  );

  const removeItem = useCallback(
    (id: string) => {
      saveCart(cart.filter((item) => item.id !== id));
      toast.info("Item removed from cart");
    },
    [cart, saveCart, toast],
  );

  const updateQty = useCallback(
    (id: string, qty: number) => {
      if (qty < 1) return;
      saveCart(cart.map((item) => (item.id === id ? { ...item, qty } : item)));
    },
    [cart, saveCart],
  );

  const clearCart = useCallback(() => {
    saveCart([]);
    toast.info("Cart cleared");
  }, [saveCart, toast]);

  const totalCount = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + Number(item.discountPrice || item.price) * item.qty, 0);

  return { cart, addItem, removeItem, updateQty, clearCart, totalCount, totalPrice, isLoaded };
}