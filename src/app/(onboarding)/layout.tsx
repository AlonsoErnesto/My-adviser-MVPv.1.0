'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import LogoSVGEdit from '@/components/ui/logo-theme';
const queryClient = new QueryClient();

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="fixed z-99 flex w-screen justify-between py-5 pl-5">
        <LogoSVGEdit />
      </div>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </div>
  );
}
