import { useToastContext } from "../contexts/Toast/useToastContext";


export const useToast = () => {
  const { show } = useToastContext();

  return {
    success: (title: string, description?: string) =>
      show({ type: "success", title, description, duration: 5000,  }),
    error: (title: string, description?: string) =>
      show({ type: "error", title, description }),
    info: (title: string, description?: string) =>
      show({ type: "info", title, description }),
  };
};