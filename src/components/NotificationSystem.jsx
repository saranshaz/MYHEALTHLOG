import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const NotificationContext = createContext();

export const useNotification = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotification must be used within a NotificationProvider');
    }
    return context;
};

export const NotificationProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);
    const [modal, setModal] = useState(null); // { title, message, onConfirm, onCancel, type: 'confirm' | 'alert' }

    // --- TOASTS ---
    const addToast = useCallback((message, type = 'info', duration = 4000) => {
        const id = Date.now().toString();
        setToasts((prev) => [...prev, { id, message, type, duration }]);

        // Auto dismiss
        if (duration > 0) {
            setTimeout(() => {
                removeToast(id);
            }, duration);
        }
    }, []);

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const notify = {
        success: (msg) => addToast(msg, 'success'),
        error: (msg) => addToast(msg, 'error'),
        warning: (msg) => addToast(msg, 'warning'),
        info: (msg) => addToast(msg, 'info'),
    };

    // --- MODALS ---
    const confirm = useCallback((message, title = 'Confirm Action') => {
        return new Promise((resolve) => {
            setModal({
                title,
                message,
                type: 'confirm',
                onConfirm: () => {
                    setModal(null);
                    resolve(true);
                },
                onCancel: () => {
                    setModal(null);
                    resolve(false);
                },
            });
        });
    }, []);

    const alertModal = useCallback((message, title = 'Alert') => {
        return new Promise((resolve) => {
            setModal({
                title,
                message,
                type: 'alert',
                onConfirm: () => {
                    setModal(null);
                    resolve(true);
                },
                onCancel: null,
            });
        });
    }, []);

    // Global override (optional, use with caution)
    useEffect(() => {
        window.$notify = notify;
        window.$confirm = confirm;
        window.$alert = alertModal;
    }, [notify, confirm, alertModal]);

    return (
        <NotificationContext.Provider value={{ notify, confirm, alert: alertModal }}>
            {children}

            {/* TOAST CONTAINER */}
            <div className="toast-container-custom">
                {toasts.map((toast) => (
                    <Toast key={toast.id} {...toast} onClose={() => removeToast(toast.id)} />
                ))}
            </div>

            {/* MODAL CONTAINER */}
            {modal && <Modal {...modal} />}
        </NotificationContext.Provider>
    );
};

const Toast = ({ message, type, duration, onClose }) => {
    // Logic for progress bar animation
    return (
        <div className={`toast-custom toast-${type} animate-slide-in`}>
            <div className="toast-content">
                <span className="toast-icon">
                    {type === 'success' && '✅'}
                    {type === 'error' && '⛔'}
                    {type === 'warning' && '⚠️'}
                    {type === 'info' && 'ℹ️'}
                </span>
                <span className="toast-message">{message}</span>
                <button className="toast-close" onClick={onClose}>×</button>
            </div>
            {duration > 0 && (
                <div className="toast-progress" style={{ animationDuration: `${duration}ms` }} />
            )}
        </div>
    );
};

const Modal = ({ title, message, type, onConfirm, onCancel }) => {
    // Close on ESC
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') {
                if (onCancel) onCancel();
                else onConfirm(); // standard alert behavior
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onConfirm, onCancel]);

    return (
        <div className="modal-backdrop-custom animate-fade-in">
            <div className="modal-custom animate-scale-up">
                {/* Header */}
                <div className="modal-header-custom">
                    <h5 className="modal-title">{title}</h5>
                </div>

                {/* Body */}
                <div className="modal-body-custom">
                    <p>{message}</p>
                </div>

                {/* Footer */}
                <div className="modal-footer-custom">
                    {type === 'confirm' && (
                        <button className="btn btn-sm btn-outline-secondary me-2" onClick={onCancel}>
                            Cancel
                        </button>
                    )}
                    <button className="btn btn-sm btn-brand" onClick={onConfirm}>
                        {type === 'confirm' ? 'Confirm' : 'OK'}
                    </button>
                </div>
            </div>
        </div>
    );
};
