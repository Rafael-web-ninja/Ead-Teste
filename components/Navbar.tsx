import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 flex items-center justify-center border-b border-gray-200/10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm">
      <div className="flex h-16 w-full items-center justify-between px-4 md:px-10 lg:px-20 xl:px-40">
        <div className="flex items-center gap-4 text-gray-800 dark:text-white cursor-pointer" onClick={() => navigate('/')}>
          <div className="size-6 text-primary">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z" fill="currentColor"></path>
            </svg>
          </div>
          <h2 className="text-lg font-bold tracking-tight">EAD Platform</h2>
        </div>
        <nav className="hidden items-center gap-8 md:flex">
          <Link to="/courses" className="text-sm font-medium text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary">
            Cursos
          </Link>
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary">
            Sobre Nós
          </a>
          <Link to="/dashboard" className="text-sm font-medium text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary">
            Dashboard
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/auth')}
            className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-wide transition-colors hover:bg-primary/90">
            <span className="truncate">Login</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;