
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

import { auth, db } from '@/config/firebase';

import {
  registerUser,
  loginUser,
  logoutUser,
} from '@/services/auth.service';

export type UserRole = 'customer' | 'dealer' | 'admin';

type AuthContextType = {
  user: User | null;
  role: UserRole | null;
  loading: boolean;
  register: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setLoading(true);
      setUser(currentUser);

      if (currentUser) {
        try {
          const userSnapshot = await getDoc(
            doc(db, 'users', currentUser.uid)
          );

          const userRole = userSnapshot.data()?.role as UserRole | undefined;

          setRole(
            userSnapshot.exists() &&
            ['customer', 'dealer', 'admin'].includes(userRole ?? '')
              ? userRole!
              : null
          );

          console.log('Logged-in user role:', userRole);
        } catch (error) {
          console.error('Error fetching user role:', error);
          setRole(null);
        }
      } else {
        setRole(null);
      }

      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const register = async (
    name: string,
    email: string,
    password: string
  ) => {
    await registerUser(name, email, password);
  };

  const login = async (email: string, password: string) => {
    await loginUser(email, password);
  };

  const logout = async () => {
    await logoutUser();
  };

  return (
    <AuthContext.Provider
      value={{ user, role, loading, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }

  return context;
}
