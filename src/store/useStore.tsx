import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { type Provider, type Booking, type User } from '../types';
import { MOCK_PROVIDERS } from '../data/mockData';

interface StoreState {
  providers: Provider[];
  bookings: Booking[];
  user: User | null;
  addProvider: (p: Omit<Provider, 'id' | 'rating' | 'reviews' | 'createdAt'>) => Provider;
  addBooking: (b: Omit<Booking, 'id' | 'status' | 'createdAt'>) => Booking;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
  login: (name: string, email: string, role: 'customer' | 'provider') => void;
  logout: () => void;
  getProvider: (id: string) => Provider | undefined;
}

const StoreContext = createContext<StoreState | undefined>(undefined);

const KEY_PROVIDERS = 'seva_providers';
const KEY_BOOKINGS = 'seva_bookings';
const KEY_USER = 'seva_user';

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {}
  return fallback;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [providers, setProviders] = useState<Provider[]>(() => load(KEY_PROVIDERS, MOCK_PROVIDERS));
  const [bookings, setBookings] = useState<Booking[]>(() => load(KEY_BOOKINGS, []));
  const [user, setUser] = useState<User | null>(() => load(KEY_USER, null));

  useEffect(() => { localStorage.setItem(KEY_PROVIDERS, JSON.stringify(providers)); }, [providers]);
  useEffect(() => { localStorage.setItem(KEY_BOOKINGS, JSON.stringify(bookings)); }, [bookings]);
  useEffect(() => { localStorage.setItem(KEY_USER, JSON.stringify(user)); }, [user]);

  const addProvider = (p: Omit<Provider, 'id' | 'rating' | 'reviews' | 'createdAt'>) => {
    const newP: Provider = {
      ...p,
      id: 'p_' + Date.now(),
      rating: 0,
      reviews: 0,
      createdAt: new Date().toISOString(),
    };
    setProviders((prev) => [newP, ...prev]);
    return newP;
  };

  const addBooking = (b: Omit<Booking, 'id' | 'status' | 'createdAt'>) => {
    const newB: Booking = {
      ...b,
      id: 'b_' + Date.now(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newB, ...prev]);
    return newB;
  };

  const updateBookingStatus = (id: string, status: Booking['status']) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  const login = (name: string, email: string, role: 'customer' | 'provider') => {
    setUser({ id: 'u_' + Date.now(), name, email, phone: '', role });
  };

  const logout = () => setUser(null);

  const getProvider = (id: string) => providers.find((p) => p.id === id);

  return (
    <StoreContext.Provider value={{ providers, bookings, user, addProvider, addBooking, updateBookingStatus, login, logout, getProvider }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
