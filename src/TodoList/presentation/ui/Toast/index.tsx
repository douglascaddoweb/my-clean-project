import { useEffect } from "react";
import { useToastContext } from "../../contexts/Toast/useToastContext";

type ColorText = {
    success: string;
    error: string;
    info: string;
    warning: string;
}

const ToastContainer = () => {
    const { messages } = useToastContext();
    useEffect(() => {
        console.log({messages});
    }, [messages])

    const colorsText: ColorText = {
        success: "green",
        error: "red",
        info: "blue",
        warning: "yellow"
    }

    return (
        <div style={{ position: "fixed", top: 20, right: 20, zIndex: 1000 }}>
            {messages.map((toast) => (
                <div key={toast.id} style={{
                    background: "white",
                    padding: "12px 20px",
                    marginBottom: 8,
                    borderRadius: 5,
                    borderLeftColor: colorsText[toast.type],
                    borderLeftStyle: "solid",
                    borderLeftWidth: 5,
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                    }}>
                        <p style={{ color: colorsText[toast.type], fontSize: 20 }}><strong>{toast.title}</strong></p>
                        {toast.description && <div><p style={{ fontSize: 16, color: "#000" }}>{toast.description}</p></div>}
                </div>
            ))}
        </div>
    );
}

export default ToastContainer