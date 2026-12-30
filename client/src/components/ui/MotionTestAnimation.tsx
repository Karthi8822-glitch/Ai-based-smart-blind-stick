import React from 'react';
import { motion } from 'framer-motion';

export const MotionTestAnimation: React.FC = () => {
  return (
    <motion.div
      data-testid="motion-test-indicator"
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="inline-flex items-center gap-2 px-2.5 py-1 text-xs font-mono rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-sm"
    >
      <motion.span
        animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="w-2 h-2 rounded-full bg-cyan-400"
      />
      <span>Motion Active</span>
    </motion.div>
  );
};
