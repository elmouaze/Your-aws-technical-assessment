/**
 * Layout Component
 * 
 * Main layout wrapper that provides consistent structure
 * across all pages including header and main content area.
 */

import { ReactNode } from 'react';
import Header from './Header';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;
