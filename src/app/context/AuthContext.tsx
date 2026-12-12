import React, { createContext, useContext, useState } from 'react';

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

interface RegisterPayload {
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

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [registeredUsers, setRegisteredUsers] = useState<
    Array<{ email: string; password: string; profile: UserProfile }>
  >([]);

  const register = async (payload: RegisterPayload) => {
    const cleanCard = payload.card_number.replace(/\s+/g, '');
    const newProfile: UserProfile = {
      id: `user-${Date.now()}`,
      name: payload.name,
      surname: payload.surname,
      email: payload.email.toLowerCase(),
      contact_number: payload.contact_number,
      address: payload.address,
      card_holder: payload.card_holder,
      card_last4: cleanCard.slice(-4) || '4242',
      card_expiry: payload.card_expiry || '12/28',
    };

    setRegisteredUsers((prev) => [
      ...prev,
      { email: payload.email.toLowerCase(), password: payload.password, profile: newProfile },
    ]);
    setUser(newProfile);
  };

  const login = async (email: string, password: string) => {
    const found = registeredUsers.find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password
    );

    if (found) {
      setUser(found.profile);
      return;
    }

    // Built-in test login so you can sign in immediately without registering first
    if (email.trim().toLowerCase() === 'test@example.com' && password === '123456') {
      setUser({
        id: 'user-test-001',
        name: 'Thabo',
        surname: 'Mokoena',
        email: 'test@example.com',
        contact_number: '082 123 4567',
        address: '15 Landdros Mare Street, Polokwane',
        card_holder: 'Thabo Mokoena',
        card_last4: '4242',
        card_expiry: '09/28',
      });
      return;
    }

    throw new Error('Invalid email or password. Register first or use test@example.com / 123456.');
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) throw new Error('Not logged in');
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
  };

  const logout = async () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile: user,
        loading: false,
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
