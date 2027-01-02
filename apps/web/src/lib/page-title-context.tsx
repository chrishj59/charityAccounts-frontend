// lib/page-title-context.tsx
'use client';

import { createContext, useContext, useState } from 'react';

const PageTitleContext = createContext<{
  title: string;
  setTitle: (t: string) => void;
} | null>(null);

export function PageTitleProvider({ children }: { children: React.ReactNode }) {
  const [title, setTitle] = useState('User Home Page');
  return (
    <PageTitleContext.Provider value={{ title, setTitle }}>
      {children}
    </PageTitleContext.Provider>
  );
}

export function usePageTitle() {
  const ctx = useContext(PageTitleContext);
  if (!ctx)
    throw new Error('usePageTitle must be used within PageTitleProvider');
  return ctx;
}
