// src/presentation/contexts/ToastContext.tsx
import { useState, type ReactNode, } from "react";
import { v4 as uuid } from "uuid";
import { ToastContext } from "./ToastContext";
import type { ToastMessage } from "../../ui/Toast/types";

export interface ToastContextType {
  messages: ToastMessage[];
  show: (toast: Omit<ToastMessage, "id">) => void;
  remove: (id: string) => void;
}

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [messages, setMessages] = useState<ToastMessage[]>([]);

  const show = (toast: Omit<ToastMessage, "id">) => {
    const id = uuid();
    const toastWithId = { ...toast, id };
    setMessages((prev) => [...prev, toastWithId]);

    setTimeout(() => remove(id), toast.duration ?? 3000);
  };

  const remove = (id: string) => {
    setMessages((msgs) => msgs.filter((msg) => msg.id !== id));
  };

  return (
    <ToastContext.Provider value={{ messages, show, remove }}>
      {children}
    </ToastContext.Provider>
  );
};



