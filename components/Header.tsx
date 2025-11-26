import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <svg className="h-10 w-10 text-blue-600 dark:text-blue-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 17H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h10l4 4v8a2 2 0 0 1-2 2h-2m-2-4v4"></path>
                <circle cx="6.5" cy="17.5" r="2.5"></circle>
                <circle cx="17.5" cy="17.5" r="2.5"></circle>
            </svg>
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white ml-3 tracking-tight">
              Trent a Truck
            </h1>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
