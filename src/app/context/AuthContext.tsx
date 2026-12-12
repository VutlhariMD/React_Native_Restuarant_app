import React, { createContext, useContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';

export interface UserProfile {
  id: string;
  name: string;
  surname: string;
  email: string;
  contact_number: string;
  address: string;
  card_holder: string;
  card_last4: string;
  card_expiry: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  name: string;
  surname: string;
  contact_number: string;
  address: string;
  card_holder: string;
  card_number: string;
  card_expiry: string;
}

interface StoredAccount {
  email: string;
  password: string;
  profile: UserProfile;
}

interface AuthContextType {
  user: UserProfile | null;
  profile: UserProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterPayload) => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

const ACTIVE_USER_KEY = 'serenebite_active_user';
const ACCOUNTS_LIST_KEY = 'serenebite_accounts_list';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Restore saved user session when the app starts
  useEffect(() => {
    const loadStoredUser = async () => {
      try {
        const savedUserJson = await SecureStore.getItemAsync(ACTIVE_USER_KEY);
        if (savedUserJson) {
          setUser(JSON.parse(savedUserJson));
        }
      } catch (error) {
        console.error('Failed to restore session:', error);
      } finally {
        setLoading(false);
      }
    };
    loadStoredUser();
  }, []);

  // Register a new user and persist to device storage
  const register = async (payload: RegisterPayload) => {
    const cleanEmail = payload.email.trim().toLowerCase();
    const cleanCard = payload.card_number.replace(/\s+/g, '');

    const existingJson = await SecureStore.getItemAsync(ACCOUNTS_LIST_KEY);
    const accounts: StoredAccount[] = existingJson ? JSON.parse(existingJson) : [];

    if (accounts.some((acc) => acc.email === cleanEmail)) {
      throw new Error('An account with this email already exists.');
    }

    const newProfile: UserProfile = {
      id: `user-${Date.now()}`,
      name: payload.name.trim(),
      surname: payload.surname.trim(),
      email: cleanEmail,
      contact_number: payload.contact_number.trim(),
      address: payload.address.trim(),
      card_holder: payload.card_holder.trim() || `${payload.name.trim()} ${payload.surname.trim()}`,
      card_last4: cleanCard.slice(-4) || '4242',
      card_expiry: payload.card_expiry.trim() || '12/28',
    };

    const updatedAccounts = [
      ...accounts,
      { email: cleanEmail, password: payload.password, profile: newProfile },
    ];

    await SecureStore.setItemAsync(ACCOUNTS_LIST_KEY, JSON.stringify(updatedAccounts));
    await SecureStore.setItemAsync(ACTIVE_USER_KEY, JSON.stringify(newProfile));
    setUser(newProfile);
  };

  // Sign in with registered account or built-in test account
  const login = async (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();

    const existingJson = await SecureStore.getItemAsync(ACCOUNTS_LIST_KEY);
    const accounts: StoredAccount[] = existingJson ? JSON.parse(existingJson) : [];

    const matchedAccount = accounts.find(
      (acc) => acc.email === cleanEmail && acc.password === password
    );

    if (matchedAccount) {
      await SecureStore.setItemAsync(ACTIVE_USER_KEY, JSON.stringify(matchedAccount.profile));
      setUser(matchedAccount.profile);
      return;
    }

    // Built-in test account for quick testing
    if (cleanEmail === 'test@example.com' && password === '123456') {
      const testProfile: UserProfile = {
        id: 'user-test-001',
        name: 'Thabo',
        surname: 'Mokoena',
        email: 'test@example.com',
        contact_number: '082 123 4567',
        address: '15 Landdros Mare Street, Polokwane',
        card_holder: 'Thabo Mokoena',
        card_last4: '4242',
        card_expiry: '09/28',
      };
      await SecureStore.setItemAsync(ACTIVE_USER_KEY, JSON.stringify(testProfile));
      setUser(testProfile);
      return;
    }

    throw new Error('Invalid email or password. Register first or use test@example.com / 123456.');
  };

  // Update logged-in user's profile details (Name, Email, Address, Contact, Card)
  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) throw new Error('You must be logged in to update your profile.');

    const updatedProfile: UserProfile = { ...user, ...updates };

    // Update inside stored accounts list as well
    const existingJson = await SecureStore.getItemAsync(ACCOUNTS_LIST_KEY);
    if (existingJson) {
      const accounts: StoredAccount[] = JSON.parse(existingJson);
      const updatedAccounts = accounts.map((acc) =>
        acc.profile.id === user.id
          ? { ...acc, email: updatedProfile.email.toLowerCase(), profile: updatedProfile }
          : acc
      );
      await SecureStore.setItemAsync(ACCOUNTS_LIST_KEY, JSON.stringify(updatedAccounts));
    }

    await SecureStore.setItemAsync(ACTIVE_USER_KEY, JSON.stringify(updatedProfile));
    setUser(updatedProfile);
  };

  // Sign out and clear active session
  const logout = async () => {
    await SecureStore.deleteItemAsync(ACTIVE_USER_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile: user,
        loading,
        login,
        register,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
