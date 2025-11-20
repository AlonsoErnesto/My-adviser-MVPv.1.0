'use client';
import { UserButton } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import { useTheme } from 'next-themes';

const UserButtonCmp = () => {
  const { resolvedTheme } = useTheme();

  return (
    <UserButton
      afterSignOutUrl="/sign-in"
      appearance={{
        baseTheme: resolvedTheme === 'dark' ? dark : undefined,
      }}
    />
  );
};

export default UserButtonCmp;
