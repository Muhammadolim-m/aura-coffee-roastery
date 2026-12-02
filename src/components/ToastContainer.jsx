import React from 'react';
import { useApp } from '../context/AppContext';

export default function ToastContainer() {
  const { toasts } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
      {toasts.map((toast) => {
        const bgClass =
          toast.type === 'error'
            ? 'bg-red-950/95 border-red-700/60 text-red-100'
            : toast.type === 'info'
            ? 'bg-stone-900/95 border-amber-500/40 text-amber-100'
            : 'bg-emerald-950/95 border-emerald-700/60 text-emerald-100';

        return (
          <div
            key={toast.id}
            className={`px-4 py-3 rounded-2xl border backdrop-blur-md shadow-2xl text-xs font-medium flex items-center gap-2.5 animate-fade-in ${bgClass}`}
          >
            <i
              className={`fas ${
                toast.type === 'error'
                  ? 'fa-exclamation-circle text-red-400'
                  : 'fa-check-circle text-emerald-400'
              }`}
            ></i>
            <span>{toast.message}</span>
          </div>
        );
      })}
    </div>
  );
}
