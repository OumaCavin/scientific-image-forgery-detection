import React from 'react';
import { Loader2 } from 'lucide-react';

/**
 * Branded fallback shown while a lazily loaded route is fetched.
 */
export const PageLoader: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center px-6" role="status" aria-live="polite">
    <div className="flex flex-col items-center gap-4">
      <Loader2 className="w-8 h-8 text-blue-600 animate-spin" aria-hidden="true" />
      <span className="text-sm font-medium text-slate-500">Loading…</span>
    </div>
  </div>
);
