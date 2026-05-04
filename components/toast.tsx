"use client";

import { useEffect, useState } from "react";

let toastTimeout: ReturnType<typeof setTimeout> | null = null;
let setGlobalMessage: ((msg: string) => void) | null = null;

export function showToast(message: string) {
  if (setGlobalMessage) {
    setGlobalMessage(message);
  }
}

export function ToastProvider() {
  const [message, setMessage] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setGlobalMessage = (msg: string) => {
      if (toastTimeout) clearTimeout(toastTimeout);
      setMessage(msg);
      setVisible(true);
      toastTimeout = setTimeout(() => {
        setVisible(false);
      }, 2000);
    };

    return () => {
      setGlobalMessage = null;
      if (toastTimeout) clearTimeout(toastTimeout);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <span className="mr-2">✓</span>
      {message}
    </div>
  );
}
