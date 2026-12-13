import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
}

/**
 * Keeps a single failed page from blanking the whole application.
 */
export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Unhandled application error:', error, info.componentStack);
  }

  private handleReset = () => {
    this.setState({ error: null });
  };

  render() {
    const { error } = this.state;

    if (!error) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-16">
        <div className="max-w-lg w-full bg-white border border-slate-200 rounded-2xl shadow-sm p-8 text-center">
          <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-amber-100 flex items-center justify-center">
            <AlertTriangle className="w-7 h-7 text-amber-600" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-3">
            Something went wrong
          </h1>
          <p className="text-slate-600 mb-6">
            This page hit an unexpected error. The rest of the application is still available.
          </p>
          <pre className="text-left text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6 overflow-x-auto">
            {error.message}
          </pre>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={this.handleReset}
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              Try again
            </button>
            <a
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-slate-100 text-slate-900 px-5 py-3 rounded-xl font-semibold hover:bg-slate-200 transition-colors"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              Back to home
            </a>
          </div>
        </div>
      </div>
    );
  }
}
