import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Menu, X, Radio } from 'lucide-react';
import { useStickData } from '../context/StickDataContext';
import { NexusLogo } from './ui/NexusLogo';
import { InstallAppButton } from './pwa/InstallAppButton';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const { isMuted, setIsMuted, isDemoMode, setIsDemoMode } = useStickData();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Overview' },
    { id: 'story', label: 'Story' },
    { id: 'problem', label: 'Challenge' },
    { id: 'technology', label: 'Technology' },
    { id: 'how-it-works', label: 'Process' },
    { id: 'ai-vision', label: 'AI Vision' },
    { id: 'hardware', label: 'Hardware' },
    { id: 'dashboard', label: 'Live Data' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'py-3.5 bg-[#07080a]/90 backdrop-blur-xl border-b border-white/[0.08]'
          : 'py-6 md:py-8 bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-2.5 sm:gap-4">
        {/* Official Brand Logo & Name */}
        <button
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 sm:gap-3 text-left group shrink-0 min-w-0"
          aria-label="Nexus – Smart Blind Stick — go to overview"
        >
          <NexusLogo
            priority
            className="w-9 h-9 md:w-10 md:h-10 lg:w-11 lg:h-11 rounded-lg border-white/15 shadow-sm transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col justify-center gap-1 min-w-0">
            <span className="font-display font-semibold text-sm sm:text-base tracking-[0.2em] text-white uppercase leading-none whitespace-nowrap">
              Nexus
            </span>
            <span className="text-[9px] font-mono tracking-[0.14em] text-zinc-400 uppercase leading-none whitespace-nowrap">
              Smart Blind Stick
            </span>
          </div>
        </button>

        {/* Minimal Desktop Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden min-[1360px]:flex items-center gap-4 2xl:gap-7 min-w-0"
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`text-[10px] 2xl:text-[11px] font-mono tracking-[0.12em] 2xl:tracking-[0.14em] uppercase transition-colors relative py-1 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-px bg-white" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Controls Group (keeps tooling right-aligned next to hamburger) */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Minimal Tooling Buttons */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            {/* Install App Button (hidden when already installed) */}
            <InstallAppButton variant="compact" />

            {/* Audio Feedback Toggle */}
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`p-2 rounded-full border transition-all ${
                isMuted
                  ? 'border-white/10 text-zinc-500 hover:text-zinc-300 bg-white/[0.02]'
                  : 'border-white/20 text-white bg-white/10'
              }`}
              title={isMuted ? 'Unmute Sonar' : 'Mute Sonar'}
              aria-label={isMuted ? 'Unmute Sonar' : 'Mute Sonar'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>

            {/* Mode Switch: Demo vs Live API */}
            <button
              onClick={() => setIsDemoMode(!isDemoMode)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-[10px] font-mono tracking-wider uppercase text-zinc-300 transition-colors"
            >
              <Radio className={`w-3 h-3 ${isDemoMode ? 'text-zinc-400' : 'text-emerald-400'}`} />
              <span>{isDemoMode ? 'Sim' : 'Live'}</span>
            </button>

            {/* Clean Minimal CTA */}
            <button
              onClick={() => handleLinkClick('dashboard')}
              className="px-4 py-1.5 bg-white text-black hover:bg-zinc-200 text-xs font-mono font-medium uppercase tracking-wider rounded-full transition-all active:scale-95 whitespace-nowrap"
            >
              Telemetry
            </button>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-[1360px]:hidden p-2 text-zinc-300 hover:text-white border border-white/10 rounded bg-white/[0.02] shrink-0"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer / Sidebar */}
      {mobileMenuOpen && (
        <div className="min-[1360px]:hidden bg-[#07080a]/98 backdrop-blur-2xl border-b border-white/10 px-6 py-5 mt-3 flex flex-col gap-4 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2.5 shrink-0">
              <NexusLogo size={32} priority className="rounded-md border-white/15" />
              <span className="text-[10px] font-mono tracking-[0.2em] text-zinc-300 uppercase whitespace-nowrap">
                Navigation
              </span>
            </div>
            <span className="text-[9px] font-mono tracking-widest text-zinc-500 uppercase">
              Nexus – Smart Blind Stick
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`text-left text-xs font-mono tracking-widest uppercase py-2 border-b border-white/5 transition-colors ${
                  activeSection === item.id ? 'text-white font-semibold' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="flex items-center gap-2 text-zinc-400 hover:text-white"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{isMuted ? 'Muted' : 'Audio On'}</span>
            </button>

            <button
              onClick={() => setIsDemoMode(!isDemoMode)}
              className="flex items-center gap-2 text-zinc-300 bg-white/5 px-3 py-1.5 border border-white/10 rounded-full"
            >
              <Radio className={`w-3 h-3 ${isDemoMode ? 'text-zinc-400' : 'text-emerald-400'}`} />
              <span>{isDemoMode ? 'Sim Mode' : 'Live API'}</span>
            </button>
          </div>

          <InstallAppButton
            variant="drawer"
            onAfterClick={() => setMobileMenuOpen(false)}
          />
        </div>
      )}
    </header>
  );
};
