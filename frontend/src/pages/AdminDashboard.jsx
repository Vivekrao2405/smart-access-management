import React from 'react';
import Navbar from '../components/Navbar';
import { motion } from 'framer-motion';
import { Users, Activity, ShieldCheck, Clock } from 'lucide-react';

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Users', value: '1,248', icon: Users, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'Active Sessions', value: '86', icon: Activity, color: 'text-green-400', bg: 'bg-green-400/10' },
    { label: 'Access Granted', value: '2,845', icon: ShieldCheck, color: 'text-purple-400', bg: 'bg-purple-400/10' },
  ];

  const recentAccess = [
    { id: 1, user: 'John Doe', location: 'Main Entrance', time: '2 mins ago', status: 'Granted' },
    { id: 2, user: 'Jane Smith', location: 'Server Room', time: '15 mins ago', status: 'Granted' },
    { id: 3, user: 'Mike Johnson', location: 'Executive Floor', time: '1 hour ago', status: 'Denied' },
    { id: 4, user: 'Sarah Williams', location: 'Lab 3', time: '2 hours ago', status: 'Granted' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pb-10">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 mt-8">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="space-y-8"
        >
          {/* Header */}
          <motion.div variants={itemVariants}>
            <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
            <p className="text-slate-400">Manage users and monitor system access in real-time.</p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="glass-panel p-6 flex items-center space-x-4">
                <div className={`p-4 rounded-xl ${stat.bg}`}>
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-white mt-1">{stat.value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Recent Activity Table */}
          <motion.div variants={itemVariants} className="glass-panel overflow-hidden">
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-white flex items-center">
                <Clock className="w-5 h-5 mr-2 text-slate-400" />
                Recent Access Logs
              </h2>
              <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5">
                    <th className="p-4 text-sm font-semibold text-slate-300 border-b border-white/10">User</th>
                    <th className="p-4 text-sm font-semibold text-slate-300 border-b border-white/10">Location</th>
                    <th className="p-4 text-sm font-semibold text-slate-300 border-b border-white/10">Time</th>
                    <th className="p-4 text-sm font-semibold text-slate-300 border-b border-white/10">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {recentAccess.map((log) => (
                    <tr key={log.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 text-slate-200">{log.user}</td>
                      <td className="p-4 text-slate-200">{log.location}</td>
                      <td className="p-4 text-slate-400 text-sm">{log.time}</td>
                      <td className="p-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          log.status === 'Granted' 
                            ? 'bg-green-400/10 text-green-400' 
                            : 'bg-red-400/10 text-red-400'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
};

export default AdminDashboard;
