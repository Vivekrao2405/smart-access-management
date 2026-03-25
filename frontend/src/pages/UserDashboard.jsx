import React from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../AuthContext';
import { motion } from 'framer-motion';
import { QrCode, MapPin, History } from 'lucide-react';

const UserDashboard = () => {
  const { user } = useAuth();
  
  const accessibleAreas = ['Main Entrance', 'Cafeteria', 'Meeting Room A', 'Floor 2 Workplace'];

  return (
    <div className="min-h-screen pb-10">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 mt-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-bold text-white mb-2">Welcome back, {user?.name}</h1>
            <p className="text-slate-400">Here is your digital access badge and current permissions.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Digital Badge */}
            <div className="glass-panel p-8 text-center flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500"></div>
              <h2 className="text-xl font-semibold text-white mb-6">Digital Access Badge</h2>
              
              <div className="bg-white p-4 rounded-2xl mb-6 inline-block">
                <QrCode className="w-48 h-48 text-slate-900" />
              </div>
              
              <p className="text-sm text-slate-400 mb-2">Scan at any terminal to access</p>
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-green-400/10 text-green-400 text-sm font-medium">
                Badge Active
              </div>
            </div>

            {/* Access Rights */}
            <div className="glass-panel p-6 flex flex-col">
              <h2 className="text-xl font-semibold text-white mb-6 flex items-center">
                <MapPin className="w-5 h-5 mr-2 text-slate-400" />
                Permitted Areas
              </h2>
              
              <ul className="space-y-3 flex-1">
                {accessibleAreas.map((area, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5"
                  >
                    <span className="text-slate-200">{area}</span>
                    <span className="text-xs text-blue-400">Granted</span>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-6 pt-6 border-t border-white/10">
                <button className="w-full flex justify-center items-center py-2.5 px-4 text-sm font-medium rounded-lg text-slate-300 bg-white/5 hover:bg-white/10 transition-colors">
                  <History className="w-4 h-4 mr-2" />
                  View Access History
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default UserDashboard;
