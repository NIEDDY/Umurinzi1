import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface SidebarProps {
  links: Array<{
    to: string;
    label: string;
    icon?: React.ReactNode;
  }>;
  className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ links, className = '' }) => {
  const location = useLocation();

  return (
    <div className={`bg-gray-800 text-white w-64 min-h-screen ${className}`}>
      <div className="p-4">
        <h2 className="text-xl font-bold">UHAS</h2>
      </div>
      <nav className="mt-8">
        <ul>
          {links.map((link) => (
            <li key={link.to} className="mb-2">
              <Link
                to={link.to}
                className={`flex items-center px-4 py-2 text-sm font-medium rounded-md ${
                  location.pathname === link.to
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {link.icon && <span className="mr-3">{link.icon}</span>}
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
