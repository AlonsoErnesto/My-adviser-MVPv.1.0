'use client';

import { UserProvider } from '@/hooks/context/userContext';
import Navbar from '@/layouts/navbar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

interface LayoutHomeProps {
  children: React.ReactNode;
}

const queryClient = new QueryClient();

export default function LayoutHome({ children }: LayoutHomeProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <Navbar>{children}</Navbar>
      </UserProvider>
    </QueryClientProvider>
  );
}
