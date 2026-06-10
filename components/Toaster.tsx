"use client";

import { useUiStore } from "@/store/uiStore";
import { X, CheckCircle, Info, AlertTriangle } from "lucide-react";
import clsx from "clsx";

export function Toaster() {
  const { toasts, removeToast } = useUiStore();

  return (
    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => {
        const isSuccess = toast.type === "success";
        const isError = toast.type === "error";

        return (
          <div
            key={toast.id}
            className={clsx(
              "pointer-events-auto flex items-center justify-between gap-4 p-4 rounded-lg shadow-lg border w-80 transform transition-all duration-300 translate-y-0 opacity-100",
              isSuccess && "bg-surface-container-lowest border-secondary text-on-surface",
              isError && "bg-error-container border-error text-on-error-container",
              !isSuccess && !isError && "bg-surface-container-lowest border-primary text-on-surface"
            )}
            role="alert"
            aria-live="polite"
          >
            <div className="flex items-center gap-3">
              {isSuccess && <CheckCircle size={20} className="text-secondary" />}
              {isError && <AlertTriangle size={20} className="text-error" />}
              {!isSuccess && !isError && <Info size={20} className="text-primary" />}
              <span className="font-label-md text-label-md">{toast.message}</span>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-current opacity-70 hover:opacity-100 focus:outline-none"
              aria-label="Close"
            >
              <X size={18} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
