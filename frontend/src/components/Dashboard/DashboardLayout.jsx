import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import useStore from '../../store/useStore';
import {
  HomeIcon,
  MapIcon,
  ClipboardDocumentListIcon,
  TruckIcon,
  BellIcon,
  ChartBarIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Dashboard', to: '/', icon: HomeIcon },
  { name: 'Live Map', to: '/map', icon: MapIcon },
  { name: 'Incidents', to: '/incidents', icon: ClipboardDocumentListIcon },
  { name: 'Resources', to: '/resources', icon: TruckIcon },
  { name: 'Alerts', to: '/alerts', icon: BellIcon },
  { name: 'Analytics', to: '/analytics', icon: ChartBarIcon },
  { name: 'Reports', to: '/reports', icon: DocumentTextIcon },
];

export default function DashboardLayout({ children }) {
  const sidebarOpen = useStore((s) => s.sidebarOpen);
  const toggleSidebar = useStore((s) => s.toggleSidebar);

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 240 : 64 }}
        className="bg-gray-900 border-r border-gray-800 flex flex-col overflow-hidden"
      >
        <div className="p-4 flex items-center justify-between h-16">
          <motion.h1
            className="text-lg font-bold whitespace-nowrap"
            animate={{ opacity: sidebarOpen ? 1 : 0 }}
          >
            {sidebarOpen && 'DMCC'}
          </motion.h1>
          <button
            onClick={toggleSidebar}
            className="p-1 rounded hover:bg-gray-800 transition"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
        <nav className="flex-1 px-2 pt-4 space-y-1">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition ${
                  isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`
              }
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span>{item.name}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-gray-800 text-xs text-gray-500">
          {sidebarOpen && '© 2025 DMCC'}
        </div>
      </motion.aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-gray-900 border-b border-gray-800 flex items-center px-6">
          <h2 className="text-lg font-semibold">Disaster Management Command Center</h2>
          <div className="ml-auto flex items-center gap-4">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-gray-400">System Online</span>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}