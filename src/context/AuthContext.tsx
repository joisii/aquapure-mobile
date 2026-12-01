
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

import {
  onAuthStateChanged,
  User,
} from 'firebase/auth';

import { auth } from '@/config/firebase';

import {
  registerUser,
  loginUser,
  logoutUser,
} from '@/services/auth.service';

// Define what our AuthContext provides
type AuthContextType = {
  user: User | null;
  loading: boolean;

  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<void>;

  login: (
    email: string,
    password: string
  ) => Promise<void>;

  logout: () => Promise<void>;
};

// Create the context
const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

type AuthProviderProps = {
  children: ReactNode;
};

// AuthProvider makes authentication available throughout the app
export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  const [loading, setLoading] = useState(true);

  // Listen for Firebase authentication changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    // Stop listening when the provider unmounts
    return unsubscribe;
  }, []);

  // Register a customer
  const register = async (
    name: string,
    email: string,
    password: string
  ) => {
    await registerUser(name, email, password);
  };

  // Login a customer
  const login = async (
    email: string,
    password: string
  ) => {
    await loginUser(email, password);
  };

  // Logout a customer
  const logout = async () => {
    await logoutUser();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook to access authentication
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
