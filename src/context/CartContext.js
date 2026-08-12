import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';

const STORAGE_KEY = '@cartotal_session_v3';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [budget, setBudget] = useState(1000);
  const [currency, setCurrency] = useState('PHP');
  const [theme, setTheme] = useState('amoled'); // 'amoled' (#000000) or 'slate' (#0F172A)
  const [isLoaded, setIsLoaded] = useState(false);
  const [lastUndoItem, setLastUndoItem] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimeoutRef = useRef(null);

  // Load persisted session on launch
  useEffect(() => {
    const loadSession = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        if (jsonValue != null) {
          const data = JSON.parse(jsonValue);
          if (data.items) setItems(data.items);
          if (data.budget !== undefined) setBudget(data.budget);
          if (data.currency) setCurrency(data.currency);
          if (data.theme) setTheme(data.theme);
        }
      } catch (e) {
        console.error('Failed to load Cartotal session', e);
      } finally {
        setIsLoaded(true);
      }
    };
    loadSession();
  }, []);

  // Save session on state update
  useEffect(() => {
    if (!isLoaded) return;
    const saveSession = async () => {
      try {
        const stateToSave = JSON.stringify({ items, budget, currency, theme });
        await AsyncStorage.setItem(STORAGE_KEY, stateToSave);
      } catch (e) {
        console.error('Failed to save Cartotal session', e);
      }
    };
    saveSession();
  }, [items, budget, currency, theme, isLoaded]);

  const triggerHaptic = (type = 'impactMedium') => {
    try {
      if (type === 'impactLight') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      else if (type === 'impactMedium') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      else if (type === 'notificationSuccess') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch (e) {
      // Safe fallback
    }
  };

  const showToast = (message, type = 'info', actionLabel = null, onAction = null) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToast({ message, type, actionLabel, onAction });
    toastTimeoutRef.current = setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const hideToast = () => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToast(null);
  };

  const addItem = (unitPrice, quantity = 1) => {
    const price = Number(unitPrice) || 0;
    const qty = Math.max(1, Number(quantity) || 1);
    if (price <= 0) return false;

    const newItem = {
      id: Date.now().toString() + Math.random().toString(36).substring(2, 5),
      unitPrice: price,
      quantity: qty,
      total: Number((price * qty).toFixed(2)),
      createdAt: new Date().toISOString(),
    };

    setItems((prev) => [newItem, ...prev]);
    setLastUndoItem(newItem);
    triggerHaptic('notificationSuccess');

    showToast(
      `Added ${qty} × ₱${price.toFixed(2)}`,
      'success',
      'Undo',
      () => undoItemById(newItem.id)
    );
    return true;
  };

  const undoItemById = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setLastUndoItem(null);
    triggerHaptic('impactMedium');
    showToast('Item removed', 'info');
  };

  const updateQuantity = (id, delta) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            return {
              ...item,
              quantity: newQty,
              total: Number((item.unitPrice * newQty).toFixed(2)),
            };
          }
          return item;
        })
        .filter(Boolean)
    );
    triggerHaptic('impactLight');
  };

  const removeItem = (id) => {
    const itemToRemove = items.find((i) => i.id === id);
    setItems((prev) => prev.filter((item) => item.id !== id));
    triggerHaptic('impactMedium');
    if (itemToRemove) {
      showToast(`Removed item`, 'warning');
    }
  };

  const undoLastAdd = () => {
    if (!lastUndoItem) return;
    undoItemById(lastUndoItem.id);
  };

  const clearCart = () => {
    setItems([]);
    setLastUndoItem(null);
    triggerHaptic('impactMedium');
    showToast('Cart reset', 'warning');
  };

  const totalCartAmount = items.reduce((sum, item) => sum + item.total, 0);
  const remainingBudget = budget - totalCartAmount;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  // Budget status logic
  const budgetRatio = budget > 0 ? totalCartAmount / budget : 0;
  let budgetStatus = 'safe'; // green
  if (budgetRatio >= 1.0) budgetStatus = 'exceeded'; // red
  else if (budgetRatio >= 0.85) budgetStatus = 'warning'; // amber

  // AMOLED Theme Tokens
  const isAmoled = theme === 'amoled';
  const colors = {
    bg: isAmoled ? '#000000' : '#0F172A',
    card: isAmoled ? '#09090B' : '#1E293B',
    cardBorder: isAmoled ? '#18181B' : '#334155',
    inputBg: isAmoled ? '#121215' : '#0F172A',
    textPrimary: '#F8FAFC',
    textSecondary: '#94A3B8',
    textMuted: '#64748B',
    accent: '#06B6D4', // Electric Cyan
    accentBg: 'rgba(6, 182, 212, 0.15)',
    success: '#10B981', // Emerald
    warning: '#F59E0B', // Amber
    danger: '#EF4444', // Crimson Red
  };

  return (
    <CartContext.Provider
      value={{
        items,
        budget,
        setBudget,
        currency,
        setCurrency,
        theme,
        setTheme,
        colors,
        isAmoled,
        toast,
        showToast,
        hideToast,
        addItem,
        updateQuantity,
        removeItem,
        undoLastAdd,
        clearCart,
        totalCartAmount,
        remainingBudget,
        itemCount,
        budgetStatus,
        budgetRatio,
        isLoaded,
        lastUndoItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
