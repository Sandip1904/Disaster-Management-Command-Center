import React from 'react';
import { ErrorBoundary as ReactErrorBoundary } from 'react-error-boundary';

function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-bold mb-4">Something went wrong</h1>
        <pre className="text-sm bg-red-900/50 p-4 rounded mb-4 overflow-auto max-h-60">
          {error.message}
        </pre>
        <button
          onClick={resetErrorBoundary}
          className="px-6 py-2 bg-blue-600 rounded hover:bg-blue-700 transition"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export default function ErrorBoundary({ children }) {
  return (
    <ReactErrorBoundary FallbackComponent={ErrorFallback}>
      {children}
    </ReactErrorBoundary>
  );
}