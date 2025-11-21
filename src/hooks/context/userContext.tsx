'use client';

import { createContext, useContext } from 'react';
import { useAuth } from '@clerk/nextjs';
import { useQuery } from '@tanstack/react-query';
import { Prisma } from '@/generated/prisma';

type User = Prisma.PersonaGetPayload<{}>;
type UserContextType = {
  user: User | null;
  isLoading: boolean;
  error: any | null;
};
const UserContext = createContext<UserContextType>({
  user: null,
  isLoading: false,
  error: null,
});

export function UserProvider({ children }: { children: React.ReactNode }) {
  const { isSignedIn } = useAuth();

  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const res = await fetch('/api/user');
      if (!res.ok) throw new Error('Error al obtener usuario');
      return res.json();
    },
    enabled: isSignedIn, // solo se ejecuta si el usuario está logueado
  });

  return (
    <UserContext.Provider value={{ user, isLoading, error }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUserData = () => useContext(UserContext);
