import React from 'react';
import { motion } from 'framer-motion';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rq-card flex flex-col items-center justify-center px-6 py-12 text-center"
    >
      <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#2A3040] bg-gradient-to-br from-[#181B23] to-[#101218] text-[#B8FF2E] shadow-lg">
        <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[#B8FF2E]/8 blur-md" />
        <div className="relative">{icon}</div>
      </div>
      <h3 className="font-display text-base font-bold text-white">{title}</h3>
      <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#9CA3B8]">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </motion.div>
  );
};
