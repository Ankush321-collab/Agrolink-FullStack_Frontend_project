import { ReactNode } from 'react';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {children}
    </div>
  );
}
