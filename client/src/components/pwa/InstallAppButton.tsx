import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Download, Share, PlusSquare, X, Smartphone, Laptop } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { usePWA } from '../../hooks/usePWA';
import { NexusLogo } from '../ui/NexusLogo';

interface InstallAppButtonProps {
  variant?: 'compact' | 'drawer';
  onAfterClick?: () => void;
  className?: string;
}

export const InstallAppButton: React.FC<InstallAppButtonProps> = ({
  variant = 'compact',
  onAfterClick,
  className = '',
}) => {
  const { canInstall, hasNativePrompt, isInstalled, isInstalling, platform, promptInstall } = usePWA();
  const [showInstructions, setShowInstructions] = useState<boolean>(false);

  useEffect(() => {
    if (!showInstructions) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowInstructions(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showInstructions]);

  // Hide completely when already installed or unsupported
  if (isInstalled || !canInstall) return null;

  const handleClick = async () => {
    if (hasNativePrompt) {
      await promptInstall();
      onAfterClick?.();
      return;
    }
    setShowInstructions(true);
  };

  const isIOS = platform === 'ios';

  const modal =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {showInstructions && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
                onClick={() => setShowInstructions(false)}
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="install-pwa-title"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: 12 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-md bg-[#07080a] border border-white/15 p-6 sm:p-7 text-zinc-100 shadow-2xl relative"
                >
                  <button
                    type="button"
                    onClick={() => setShowInstructions(false)}
                    aria-label="Close install instructions"
                    className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white border border-white/10 hover:border-white/25 rounded-full transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-3.5 mb-6 pr-8">
                    <NexusLogo size={44} priority />
                    <div>
                      <h2
                        id="install-pwa-title"
                        className="font-display font-medium text-lg text-white tracking-tight"
                      >
                        Install Nexus
                      </h2>
                      <p className="text-[11px] font-mono uppercase tracking-widest text-zinc-400">
                        {isIOS ? 'iPhone & iPad (Safari)' : 'macOS (Safari)'}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed mb-5">
                    Add <span className="text-white font-medium">Nexus – Smart Blind Stick</span> for fast full-screen standalone access.
                  </p>

                  {isIOS ? (
                    <ol className="space-y-4 text-sm text-zinc-200 font-sans">
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-xs font-mono text-white shrink-0 mt-0.5">
                          1
                        </span>
                        <span className="leading-relaxed">
                          Tap the <strong className="text-white inline-flex items-center gap-1">Share <Share className="w-3.5 h-3.5 inline" /></strong> button in your Safari toolbar.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-xs font-mono text-white shrink-0 mt-0.5">
                          2
                        </span>
                        <span className="leading-relaxed">
                          Scroll down and select{' '}
                          <strong className="text-white inline-flex items-center gap-1">
                            Add to Home Screen <PlusSquare className="w-3.5 h-3.5 inline" />
                          </strong>
                          .
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-xs font-mono text-white shrink-0 mt-0.5">
                          3
                        </span>
                        <span className="leading-relaxed">
                          Tap <strong className="text-white">Add</strong> in the top-right corner to launch Nexus as a standalone app.
                        </span>
                      </li>
                    </ol>
                  ) : (
                    <ol className="space-y-4 text-sm text-zinc-200 font-sans">
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-xs font-mono text-white shrink-0 mt-0.5">
                          1
                        </span>
                        <span className="leading-relaxed">
                          In Safari&apos;s menu bar, click <strong className="text-white">File</strong> (or the{' '}
                          <strong className="text-white inline-flex items-center gap-1">Share <Share className="w-3.5 h-3.5 inline" /></strong> button).
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-xs font-mono text-white shrink-0 mt-0.5">
                          2
                        </span>
                        <span className="leading-relaxed">
                          Choose <strong className="text-white">Add to Dock</strong>.
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="w-6 h-6 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-xs font-mono text-white shrink-0 mt-0.5">
                          3
                        </span>
                        <span className="leading-relaxed">
                          Click <strong className="text-white">Add</strong> to open Nexus directly from your macOS Dock.
                        </span>
                      </li>
                    </ol>
                  )}

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono text-zinc-500 flex items-center gap-1.5">
                      {isIOS ? <Smartphone className="w-3.5 h-3.5" /> : <Laptop className="w-3.5 h-3.5" />}
                      Live telemetry requires internet
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowInstructions(false)}
                      className="px-4 py-1.5 bg-white text-black hover:bg-zinc-200 text-xs font-mono font-medium uppercase tracking-wider rounded-full transition-colors"
                    >
                      Got it
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  if (variant === 'drawer') {
    return (
      <>
        <button
          type="button"
          onClick={handleClick}
          disabled={isInstalling}
          className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-white/20 bg-white/[0.06] hover:bg-white/[0.12] text-xs font-mono uppercase tracking-wider text-white transition-all active:scale-[0.98] disabled:opacity-60 ${className}`}
        >
          <Download className="w-3.5 h-3.5" />
          <span>{isInstalling ? 'Installing...' : isIOS ? 'Add to Home Screen' : 'Install App'}</span>
        </button>
        {modal}
      </>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={isInstalling}
        title="Install Nexus App"
        aria-label="Install Nexus App"
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/[0.12] text-[10px] font-mono tracking-wider uppercase text-zinc-200 hover:text-white transition-colors disabled:opacity-60 whitespace-nowrap ${className}`}
      >
        <Download className="w-3 h-3" />
        <span>{isInstalling ? 'Installing' : 'Install'}</span>
      </button>
      {modal}
    </>
  );
};
