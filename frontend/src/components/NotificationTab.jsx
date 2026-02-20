import { useState } from "react";

const INITIAL_NOTIFICATIONS = [
    {
        id: 1,
        type: "appointment",
        title: "Appointment Reminder",
        message: "You have a checkup with Dr. Sarah Johnson today at 10:00 AM.",
        time: "2 hours ago",
        unread: true,
        important: true,
        icon: "📅",
        color: "bg-soft-blue text-info"
    },
    {
        id: 2,
        type: "medicine",
        title: "Medicine Time",
        message: "It's time for your morning dose of Cetirizine.",
        time: "4 hours ago",
        unread: true,
        important: false,
        icon: "💊",
        color: "bg-soft-purple text-brand"
    },
    {
        id: 3,
        type: "report",
        title: "Report Uploaded",
        message: "Your Blood Test results have been uploaded by City Lab.",
        time: "Yesterday",
        unread: false,
        important: false,
        icon: "📄",
        color: "bg-soft-green text-success"
    },
    {
        id: 4,
        type: "alert",
        title: "Security Alert",
        message: "A new device logged into your account from NYC, USA.",
        time: "2 days ago",
        unread: false,
        important: true,
        icon: "⚠️",
        color: "bg-soft-orange text-warning"
    },
];

export default function NotificationTab({ onClose }) {
    const [activeFilter, setActiveFilter] = useState("All");
    const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

    const filteredNotifications = notifications.filter(n => {
        if (activeFilter === "Unread") return n.unread;
        if (activeFilter === "Important") return n.important;
        return true;
    });

    const markAsRead = (id) => {
        setNotifications(notifications.map(n =>
            n.id === id ? { ...n, unread: false } : n
        ));
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, unread: false })));
    };

    const deleteNotification = (id, e) => {
        e.stopPropagation();
        setNotifications(notifications.filter(n => n.id !== id));
    };

    return (
        <div className="notification-tab animate-scale-up" onClick={(e) => e.stopPropagation()}>
            <div className="notification-header d-flex justify-content-between align-items-center">
                <div>
                    <h6 className="fw-bold mb-0">Notifications</h6>
                    <small className="text-muted">{notifications.filter(n => n.unread).length} unread messages</small>
                </div>
                <button
                    onClick={markAllAsRead}
                    className="btn btn-link btn-sm text-decoration-none text-brand fw-bold p-0"
                >
                    Mark all as read
                </button>
            </div>

            <div className="notification-filters">
                {["All", "Unread", "Important"].map(f => (
                    <button
                        key={f}
                        onClick={() => setActiveFilter(f)}
                        className={`notification-filter-btn ${activeFilter === f ? 'active' : ''}`}
                    >
                        {f}
                    </button>
                ))}
            </div>

            <div className="notification-list custom-scrollbar">
                {filteredNotifications.length > 0 ? (
                    filteredNotifications.map((n) => (
                        <div
                            key={n.id}
                            onClick={() => markAsRead(n.id)}
                            className={`notification-item ${n.unread ? 'unread' : ''}`}
                        >
                            <div className={`notification-icon-wrapper ${n.color}`}>
                                {n.icon}
                            </div>
                            <div className="notification-content">
                                <div className="d-flex justify-content-between align-items-start">
                                    <div className="notification-title">{n.title}</div>
                                    <button
                                        onClick={(e) => deleteNotification(n.id, e)}
                                        className="btn btn-link btn-sm p-0 border-0 opacity-50 hover-opacity-100"
                                        title="Remove"
                                    >
                                        ✕
                                    </button>
                                </div>
                                <div className="notification-message text-truncate-2">{n.message}</div>
                                <div className="notification-time">{n.time}</div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="notification-empty">
                        <div className="notification-empty-icon">🔔</div>
                        <h6 className="fw-bold">No notifications yet</h6>
                        <p className="small text-muted mb-0">We'll notify you when something important happens.</p>
                    </div>
                )}
            </div>

            <div className="p-3 bg-light text-center border-top">
                <button className="btn btn-link btn-sm text-brand fw-bold text-decoration-none" onClick={onClose}>
                    Hide Center
                </button>
            </div>
        </div>
    );
}
