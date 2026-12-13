import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Upload, BarChart3, Info, SearchX } from 'lucide-react';

const destinations = [
  { to: '/analyze', label: 'Analyze Images', description: 'Upload a biomedical image', icon: Upload },
  { to: '/statistics', label: 'Statistics', description: 'Review detection metrics', icon: BarChart3 },
  { to: '/about', label: 'About', description: 'Project and competition details', icon: Info },
];

export const NotFoundPage: React.FC = () => (
  <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center px-6 py-20">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-2xl w-full text-center"
    >
      <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
        <SearchX className="w-8 h-8 text-white" aria-hidden="true" />
      </div>

      <p className="text-sm font-semibold tracking-widest text-blue-600 uppercase mb-3">
        Error 404
      </p>
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4">
        This page could not be found
      </h1>
      <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl mx-auto">
        The address you followed does not match any page in this application. The links below
        take you back to the parts of the system that do work.
      </p>

      <Link
        to="/"
        className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-7 py-3.5 rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg shadow-blue-500/25 hover:-translate-y-0.5 mb-12"
      >
        <Home className="w-5 h-5" aria-hidden="true" />
        Back to home
      </Link>

      <div className="grid sm:grid-cols-3 gap-4 text-left">
        {destinations.map(({ to, label, description, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className="group bg-white rounded-2xl border border-slate-200 p-5 hover:border-blue-300 hover:shadow-lg transition-all duration-300"
          >
            <Icon className="w-5 h-5 text-blue-600 mb-3" aria-hidden="true" />
            <div className="font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
              {label}
            </div>
            <div className="text-sm text-slate-500 mt-1">{description}</div>
          </Link>
        ))}
      </div>
    </motion.div>
  </div>
);
