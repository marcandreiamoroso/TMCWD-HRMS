import { useState } from "react";
import {
  Bell,
  CheckCheck,
  CalendarDays,
  FileText,
  Clock,
  Info,
  Trash2,
  Check,
  Filter,
} from "lucide-react";

function Notifications() {
  const [filter, setFilter] = useState("All");

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Leave Application Approved",
      message:
        "Your Sick Leave application for November 10–11, 2026 has been approved by HR.",
      category: "Leave",
      date: "December 1, 2026",
      time: "9:30 AM",
      read: false,
    },
    {
      id: 2,
      title: "Document Request Update",
      message:
        "Your Service Record request is currently being processed by the HR Department.",
      category: "Documents",
      date: "December 1, 2026",
      time: "8:45 AM",
      read: false,
    },
    {
      id: 3,
      title: "Attendance Reminder",
      message:
        "Please remember to record your time in and time out every working day.",
      category: "Attendance",
      date: "November 30, 2026",
      time: "7:30 AM",
      read: true,
    },
    {
      id: 4,
      title: "Performance Evaluation Available",
      message:
        "Your performance evaluation for January–June 2026 is now available for viewing.",
      category: "Performance",
      date: "November 28, 2026",
      time: "2:15 PM",
      read: true,
    },
    {
      id: 5,
      title: "Leave Application Received",
      message:
        "Your Vacation Leave application has been successfully received and is awaiting HR review.",
      category: "Leave",
      date: "November 28, 2026",
      time: "10:00 AM",
      read: true,
    },
    {
      id: 6,
      title: "HR Announcement",
      message:
        "All employees are reminded to update their personal information in the HRMS.",
      category: "Announcement",
      date: "November 25, 2026",
      time: "9:00 AM",
      read: true,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((notification) => {
    if (filter === "All") return true;
    if (filter === "Unread") return !notification.read;
    if (filter === "Read") return notification.read;
    return notification.category === filter;
  });

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification,
      ),
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, read: true })),
    );
  };

  const deleteNotification = (id) => {
    setNotifications((prev) =>
      prev.filter((notification) => notification.id !== id),
    );
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to clear all notifications?")) {
      setNotifications([]);
    }
  };

  const getCategoryStyle = (category) => {
    const styles = {
      Leave: "bg-blue-100 text-blue-700",
      Documents: "bg-purple-100 text-purple-700",
      Attendance: "bg-amber-100 text-amber-700",
      Performance: "bg-green-100 text-green-700",
      Announcement: "bg-slate-100 text-slate-700",
    };

    return styles[category] || "bg-slate-100 text-slate-700";
  };

  const getCategoryIcon = (category) => {
    const icons = {
      Leave: CalendarDays,
      Documents: FileText,
      Attendance: Clock,
      Performance: CheckCheck,
      Announcement: Info,
    };

    return icons[category] || Bell;
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Notifications</h1>
          <p className="mt-1 text-sm text-slate-500">
            Stay updated with your HR activities and announcements.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <CheckCheck size={17} />
            Mark All as Read
          </button>

          <button
            onClick={clearAll}
            disabled={notifications.length === 0}
            className="flex items-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 size={17} />
            Clear All
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Total Notifications
            </p>
            <Bell className="text-blue-600" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">
            {notifications.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">All notifications</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Unread</p>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
              <Bell size={20} />
            </span>
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">
            {unreadCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">Require your attention</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Read</p>
            <CheckCheck className="text-green-600" size={22} />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">
            {notifications.length - unreadCount}
          </p>
          <p className="mt-1 text-xs text-slate-500">Previously viewed</p>
        </div>
      </div>

      {/* Notification List */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-slate-800">
              Recent Notifications
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              You have {unreadCount} unread notification(s).
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Filter size={17} className="text-slate-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Notifications</option>
              <option value="Unread">Unread</option>
              <option value="Read">Read</option>
              <option value="Leave">Leave</option>
              <option value="Documents">Documents</option>
              <option value="Attendance">Attendance</option>
              <option value="Performance">Performance</option>
              <option value="Announcement">Announcements</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredNotifications.map((notification) => {
            const CategoryIcon = getCategoryIcon(notification.category);

            return (
              <div
                key={notification.id}
                className={`flex flex-col gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-start ${
                  !notification.read ? "bg-blue-50/40" : "bg-white"
                }`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                  <CategoryIcon size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-slate-800">
                      {notification.title}
                    </h3>

                    {!notification.read && (
                      <span className="h-2 w-2 rounded-full bg-blue-600" />
                    )}

                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${getCategoryStyle(notification.category)}`}
                    >
                      {notification.category}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {notification.message}
                  </p>

                  <p className="mt-3 text-xs text-slate-400">
                    {notification.date} · {notification.time}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {!notification.read && (
                    <button
                      onClick={() => markAsRead(notification.id)}
                      title="Mark as read"
                      className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-100"
                    >
                      <Check size={18} />
                    </button>
                  )}

                  <button
                    onClick={() => deleteNotification(notification.id)}
                    title="Delete notification"
                    className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            );
          })}

          {filteredNotifications.length === 0 && (
            <div className="px-6 py-16 text-center">
              <Bell size={36} className="mx-auto text-slate-300" />
              <h3 className="mt-3 font-semibold text-slate-700">
                No notifications found
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                You're all caught up or there are no notifications in this
                category.
              </p>
            </div>
          )}
        </div>

        {filteredNotifications.length > 0 && (
          <div className="border-t border-slate-200 px-6 py-4 text-sm text-slate-500">
            Showing {filteredNotifications.length} notification(s)
          </div>
        )}
      </div>
    </div>
  );
}

export default Notifications;
