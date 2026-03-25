import React from 'react';
import { useAuth } from '../AuthContext';
import { LogOut, Shield } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="glass-panel mx-4 mt-4 px-6 py-4 flex justify-between items-center z-50 relative">
      <div className="flex items-center space-x-2">
        <Shield className="w-6 h-6 text-blue-400" />
        <span className="font-semibold text-lg bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
          Smart Access
        </span>
      </div>
      <div className="flex items-center space-x-6">
        <div className="flex flex-col items-end">
          <span className="text-sm font-medium text-slate-200">{user?.name}</span>
          <span className="text-xs text-slate-400 capitalize">{user?.role}</span>
        </div>
        <button
          onClick={logout}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-300 hover:text-white"
          title="Logout"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
