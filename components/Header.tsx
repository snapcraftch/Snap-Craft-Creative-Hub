
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full bg-[#050505] px-8 pt-8 pb-4 flex flex-col items-start border-none">
      <div className="flex flex-col">
        <h1 className="text-3xl font-extrabold tracking-tighter text-white uppercase leading-none mb-1">
          SNAP CRAFT
        </h1>
        <p className="text-[10px] uppercase tracking-[0.5em] text-gray-500 font-bold">
          Creative Hub
        </p>
      </div>
    </header>
  );
};

export default Header;
