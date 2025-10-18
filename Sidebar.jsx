import React from 'react';
import { Link } from 'react-router-dom';
import { HomeIcon, DocumentTextIcon, FolderIcon, UsersIcon, Cog6ToothIcon } from '@heroicons/react/24/outline';

const Item = ({to, icon: Icon, children}) => (
  <Link to={to} className="flex items-center gap-3 px-4 py-2 rounded hover:bg-gray-100">
    <Icon className="w-5 h-5 text-gray-600" />
    <span className="text-sm text-gray-800">{children}</span>
  </Link>
);

export default function Sidebar(){ 
  return (
    <aside className="w-64 bg-white h-full border-r hidden md:block">
      <div className="p-4 border-b">
        <h2 className="text-lg font-bold">Admin Dashboard</h2>
      </div>
      <nav className="p-4 space-y-1">
        <Item to="/" icon={HomeIcon}>Overview</Item>
        <Item to="/posts" icon={DocumentTextIcon}>Posts</Item>
        <Item to="/categories" icon={FolderIcon}>Categories</Item>
        <Item to="/users" icon={UsersIcon}>Users</Item>
        <Item to="/settings" icon={Cog6ToothIcon}>Settings</Item>
      </nav>
    </aside>
  );
}
