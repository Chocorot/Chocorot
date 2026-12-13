import type { ReactElement, ReactNode } from 'react';
import { AuthProvider } from '@/components/Firebase/AuthContext';

export default function AuthDemoLayout({ children }: { children: ReactNode }): ReactElement {
  return <AuthProvider>{children}</AuthProvider>;
}
