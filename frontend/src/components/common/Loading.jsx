import React from 'react';
import { motion } from 'framer-motion';

export default function Loading({ fullScreen = false }) {
  const containerClasses = fullScreen
    ? 'flex items-center justify-center min-h-screen bg-gray-900'
    : 'flex items-center justify-center p-10';

  return (
    <div className={containerClasses}>
      <motion.div
        className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
      />
    </div>
  );
}