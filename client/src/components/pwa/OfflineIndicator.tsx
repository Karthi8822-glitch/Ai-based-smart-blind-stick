import React from 'react';
import { WifiOff, RefreshCw } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePWA } from '../../hooks/usePWA';

export const OfflineIndicator: React.FC = () => {
  const { isOnline } = usePWA();

  return (
    <AnimatePresence>
      {!isOnline && (
        <motion.div
          role="status"
          aria-live="assertive"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.25 }}
          className="fixed top-[72px] sm:top-[76px] left-4 right-4 z-40 max-w-3xl mx-auto px-4 py-3 bg-zinc-950/95 border border-amber-500/50 backdrop-blur-xl rounded-lg shadow-2xl flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3 min-w-0">
            <WifiOff className="w-4 h-4 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-300">
                You are offline
              </p>
              <p className="text-[11px] text-zinc-300 font-sans leading-snug">
                Live sensor readings, GPS location, AI vision, and SOS alerts are paused and never shown from cache.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-amber-400/40 bg-amber-500/10 hover:bg-amber-500/20 text-[10px] font-mono uppercase tracking-wider text-amber-200 shrink-0 transition-colors"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Retry</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
