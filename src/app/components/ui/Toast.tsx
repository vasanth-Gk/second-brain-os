"use client";
import React, { createContext, useContext, useState, useCallback } from "react";
import { X, CheckCircle, Info, AlertTriangle, AlertCircle } from "lucide-react";

export type ToastType = "success" | "info" | "warning" | "error";

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  addToast: (message: string, type?: ToastType) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback((message: string, type: ToastType = "success") => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, type }]);

    // Auto dismiss after 3 seconds
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  }, [removeToast]);

  const icons = {
    success: <CheckCircle className="h-4.5 w-4.5 text-emerald-450" />,
    info: <Info className="h-4.5 w-4.5 text-blue-450" />,
    warning: <AlertTriangle className="h-4.5 w-4.5 text-amber-500" />,
    error: <AlertCircle className="h-4.5 w-4.5 text-rose-500" />
  };

  const borders = {
    success: "border-emerald-500/20 bg-zinc-900/95 shadow-emerald-500/[0.02]",
    info: "border-blue-500/20 bg-zinc-900/95 shadow-blue-500/[0.02]",
    warning: "border-amber-500/20 bg-zinc-900/95 shadow-amber-500/[0.02]",
    error: "border-red-500/20 bg-zinc-900/95 shadow-red-500/[0.02]"
  };

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      
      {/* Toast Alert Viewport */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none select-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start justify-between gap-3.5 rounded-xl border p-4 shadow-lg backdrop-blur-md animate-slide-in ${borders[toast.type]}`}
            role="alert"
          >
            <div className="flex gap-2.5">
              <span className="mt-0.5 shrink-0">{icons[toast.type]}</span>
              <p className="text-xs font-medium text-zinc-200 leading-normal">
                {toast.message}
              </p>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="shrink-0 p-0.5 rounded text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300 transition-all cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
