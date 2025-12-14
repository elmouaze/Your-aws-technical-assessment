/**
 * Header Component
 * 
 * Main navigation header with YourAWS branding.
 * Contains logo and navigation links.
 */

import { Link, useLocation } from 'react-router-dom';
import logo from '@/assets/logo.png';
import { Users } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo & Brand */}
        <Link to="/" className="flex items-center gap-3 transition-smooth hover:opacity-80">
          <img src={logo} alt="YourAWS Logo" className="h-10 w-auto" />
        </Link>

        {/* Navigation */}
        <nav className="flex items-center gap-6">
          <Link
            to="/"
            className={`flex items-center gap-2 text-sm font-medium transition-smooth ${
              location.pathname === '/'
                ? 'text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Users className="h-4 w-4" />
            <span>Users</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
