import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-brand-bg min-h-screen flex items-center justify-center text-center px-6">
      <div className="max-w-md space-y-6">
        <span className="text-4xl font-extrabold font-mono text-brand-blue">404</span>
        <h1 className="text-3xl font-extrabold text-brand-navy">Page Not Found</h1>
        <p className="text-sm text-brand-slate leading-relaxed">
          The procurement page or document path you requested does not exist or has been relocated.
        </p>
        <div>
          <Link
            to="/"
            className="inline-flex items-center space-x-2 bg-brand-navy hover:bg-brand-blue text-white px-6 py-3 rounded-precise text-xs font-bold uppercase tracking-wider transition-colors shadow-subtle"
          >
            <Home className="w-4 h-4" />
            <span>RETURN TO HOMEPAGE</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
