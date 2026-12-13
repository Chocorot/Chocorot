import type { Metadata } from 'next';
import type { ReactElement, ReactNode } from 'react';
import { AuthProvider } from '@/components/Firebase/AuthContext';

export const metadata: Metadata = {
  title: 'Firebase Backend Demo',
  robots: { index: false, follow: false },
};

export default function AuthDemoLayout({ children }: { children: ReactNode }): ReactElement {
  return <AuthProvider>{children}</AuthProvider>;
}
