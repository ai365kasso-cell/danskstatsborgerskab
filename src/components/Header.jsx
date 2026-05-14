import React from 'react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold text-blue-600">DanskStatsborger</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Hjem</a>
            <a href="#features" className="text-gray-700 hover:text-blue-600 font-medium">Fordele</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Træning</a>
            <a href="#" className="text-gray-700 hover:text-blue-600 font-medium">Kontakt</a>
          </nav>
          <div className="flex items-center">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md font-medium hover:bg-blue-700 transition-colors">
              Kom i gang
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
