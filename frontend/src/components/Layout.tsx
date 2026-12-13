import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  Menu,
  X,
  Upload,
  BarChart3,
  FileImage,
  Info,
  Github,
  ExternalLink,
  Activity,
  AlertCircle,
  CheckCircle,
  CircleDashed
} from 'lucide-react';
import { useApiStatus } from '../hooks/useApiStatus';

interface LayoutProps {
  children: React.ReactNode;
}

const navigation = [
  { name: 'Home', href: '/', icon: Brain },
  { name: 'Analyze Images', href: '/analyze', icon: Upload },
  { name: 'Results', href: '/results', icon: FileImage },
  { name: 'Statistics', href: '/statistics', icon: BarChart3 },
  { name: 'About', href: '/about', icon: Info },
];

const COMPETITION_URL =
  'https://www.kaggle.com/competitions/recodai-luc-scientific-image-forgery-detection';
const REPOSITORY_URL = 'https://github.com/OumaCavin/scientific-image-forgery-detection';

const statusConfig = {
  checking: {
    label: 'Checking service',
    icon: CircleDashed,
    dot: 'bg-slate-400',
    text: 'text-slate-500',
    pill: 'bg-slate-100 border-slate-200',
  },
  online: {
    label: 'Service online',
    icon: CheckCircle,
    dot: 'bg-emerald-500',
    text: 'text-emerald-700',
    pill: 'bg-emerald-50 border-emerald-200',
  },
  offline: {
    label: 'Service unreachable',
    icon: AlertCircle,
    dot: 'bg-amber-500',
    text: 'text-amber-700',
    pill: 'bg-amber-50 border-amber-200',
  },
  unconfigured: {
    label: 'Demo mode',
    icon: Activity,
    dot: 'bg-blue-500',
    text: 'text-blue-700',
    pill: 'bg-blue-50 border-blue-200',
  },
} as const;

const ApiStatusBadge: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const status = useApiStatus();
  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border ${config.pill} ${config.text} px-3 py-1.5 text-xs font-semibold`}
      title={
        status === 'unconfigured'
          ? 'No analysis backend is configured for this deployment.'
          : status === 'offline'
            ? 'The configured analysis backend did not respond to the health check.'
            : status === 'online'
              ? 'The analysis backend responded to the health check.'
              : 'Contacting the analysis backend.'
      }
    >
      <span className={`h-2 w-2 rounded-full ${config.dot} ${status === 'checking' ? 'animate-pulse' : ''}`} aria-hidden="true" />
      {!compact && <span>{config.label}</span>}
      <Icon className="w-3.5 h-3.5 sr-only" aria-hidden="true" />
    </span>
  );
};

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu on navigation, on Escape, and when the viewport grows.
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-lg border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3" aria-label="Scientific Image Forgery Detection home">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-md shadow-blue-500/20">
                <Brain className="w-6 h-6 text-white" aria-hidden="true" />
              </div>
              <div>
                <span className="text-lg sm:text-xl font-bold text-slate-900 leading-tight whitespace-nowrap">
                  Scientific Forgery Detection
                </span>
                <p className="text-xs text-slate-500">by Cavin Otieno</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1" aria-label="Primary">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.href;

                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`
                      relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                      ${isActive
                        ? 'text-blue-700 bg-blue-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                      }
                    `}
                  >
                    <div className="flex items-center space-x-2">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      <span>{item.name}</span>
                    </div>
                    {isActive && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"
                        layoutId="activeTab"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Competition Info & GitHub */}
            <div className="hidden lg:flex items-center space-x-3">
              <ApiStatusBadge />
              <a
                href={COMPETITION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                <span className="hidden xl:inline">Recod.ai/LUC Competition</span>
                <span className="xl:hidden">Competition</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={REPOSITORY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View this project on GitHub"
                className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-slate-200 overflow-hidden"
            >
              <nav className="px-4 py-6 space-y-1" aria-label="Mobile">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.href;

                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`
                        flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200
                        ${isActive
                          ? 'text-blue-700 bg-blue-50'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                        }
                      `}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}

                {/* Mobile Links */}
                <div className="pt-4 mt-4 border-t border-slate-200 space-y-1">
                  <div className="px-3 py-2">
                    <ApiStatusBadge />
                  </div>
                  <a
                    href={COMPETITION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 px-3 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" aria-hidden="true" />
                    <span>Competition</span>
                  </a>
                  <a
                    href={REPOSITORY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 px-3 py-3 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors"
                  >
                    <Github className="w-5 h-5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1 page-shell">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900">Scientific Forgery Detection</h2>
                  <p className="text-sm text-slate-500">by Cavin Otieno</p>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                An open system for detecting copy-move forgeries in biomedical research images,
                built for the Recod.ai/LUC Scientific Image Forgery Detection competition.
              </p>
            </div>

            <div>
              <h2 className="font-semibold text-slate-900 mb-4">Competition</h2>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <a
                    href={COMPETITION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-slate-900 transition-colors"
                  >
                    Recod.ai/LUC Competition
                  </a>
                </li>
                <li>Objective: identify duplicated regions</li>
                <li>Prize pool: $55,000</li>
                <li>Metric: variant of the F1 score</li>
              </ul>
            </div>

            <div>
              <h2 className="font-semibold text-slate-900 mb-4">Technology</h2>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>Deep learning &amp; computer vision</li>
                <li>React &amp; TypeScript</li>
                <li>Python &amp; FastAPI</li>
                <li>Run-length encoded mask export</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-sm text-slate-500">
                &copy; {new Date().getFullYear()} Cavin Otieno. Built for the Recod.ai/LUC Scientific Image
                Forgery Detection Competition.
              </p>
              <div className="flex items-center space-x-6">
                <a
                  href={REPOSITORY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-slate-500 hover:text-slate-700 transition-colors"
                >
                  View on GitHub
                </a>
                <span className="text-sm text-slate-500">Version 1.1.0</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
