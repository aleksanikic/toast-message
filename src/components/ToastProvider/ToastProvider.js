import React from "react";
import { useKeyDown } from "../../hooks/useKeyDown.js";
export const ToastContext = React.createContext();
function ToastProvider({ children }) {
    const [toasts, setToasts] = React.useState([]);

    const escapeHandler = React.useCallback(()=>{setToasts([])},[])
    useKeyDown('Escape',escapeHandler)
    function createToast(message, variant) {
        setToasts([
            ...toasts,
            {
                id: crypto.randomUUID(),
                message,
                variant,
            },
        ]);
    }

    function dismissToast(id) {
        const nextToasts = toasts.filter((toast) => {
            return toast.id !== id;
        });
        setToasts(nextToasts);
    }
    return (
        <ToastContext value={{ toasts, dismissToast, createToast }}>
            {children}
        </ToastContext>
    );
}

export default ToastProvider;
