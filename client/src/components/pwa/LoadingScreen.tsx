import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NexusLogo } from '../ui/NexusLogo';

export const LoadingScreen: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const minDelay = prefersReduced ? 150 : 650;
    let dismissed = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      setVisible(false);
    };

    const scheduleDismiss = () => {
      timer = setTimeout(dismiss, minDelay);
    };

    if (document.readyState === 'complete') {
      scheduleDismiss();
    } else {
      window.addEventListener('load', scheduleDismiss, { once: true });
      // Safety fallback so splash never lingers on slow external resources
      timer = setTimeout(dismiss, 1600);
    }

    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('load', scheduleDismiss);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading Nexus Smart Blind Stick"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center gap-6 select-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-5"
          >
            <NexusLogo size={96} bordered={false} priority className="rounded-none" />
            <div className="flex flex-col items-center gap-1.5">
              <span className="font-display font-semibold text-base tracking-[0.26em] text-white uppercase leading-none">
                Nexus
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-400 uppercase leading-none">
                Smart Blind Stick
              </span>
            </div>
            <div className="w-28 h-px bg-white/10 overflow-hidden relative mt-1">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
