import React from 'react';

export default function Topbar(){ 
  return (
    <header className="flex items-center justify-between p-4 bg-white border-b">
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 rounded bg-gray-100">Menu</button>
        <input placeholder="Search posts or users..." className="px-3 py-2 rounded border w-80" />
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded hover:bg-gray-100">🔔</button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center">R</div>
          <div className="text-sm">Admin</div>
        </div>
      </div>
    </header>
  );
}
