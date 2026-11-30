import { useMemo, useState } from "react";
import {
  Bell,
  Check,
  CheckCheck,
  Trash2,
  Search,
  CalendarDays,
  UserPlus,
  ClipboardList,
  FileText,
  AlertCircle,
  X,
  Mail,
} from "lucide-react";

const initialNotifications = [
  {
    id: 1,
    title: "New leave application",
    message:
      "Juan Dela Cruz submitted a Vacation Leave application for December 5–7, 2026.",
    category: "Leave",
    date: "2026-12-01",
    time: "09:30 AM",
    read: false,
    icon: CalendarDays,
  },
  {
    id: 2,
    title: "New employee added",
    message: "A new employee record has been added to the employee database.",
    category: "Employee",
    date: "2026-12-01",
    time: "08:45 AM",
    read: false,
    icon: UserPlus,
  },
  {
    id: 3,
    title: "Employee request submitted",
    message: "Maria Santos requested a Certificate of Employment.",
    category: "Request",
    date: "2026-11-30",
    time: "03:15 PM",
    read: true,
    icon: FileText,
  },
  {
    id: 4,
    title: "Performance review reminder",
    message:
      "There are pending employee performance evaluations that need your attention.",
    category: "Reminder",
    date: "2026-11-30",
    time: "10:00 AM",
    read: false,
    icon: AlertCircle,
  },
  {
    id: 5,
    title: "Training scheduled",
    message:
      "A new employee training session has been scheduled for December 10, 2026.",
    category: "Training",
    date: "2026-11-29",
    time: "01:20 PM",
    read: true,
    icon: ClipboardList,
  },
  {
    id: 6,
    title: "Leave application updated",
    message: "Pedro Reyes’ Emergency Leave application has been rejected.",
    category: "Leave",
    date: "2026-11-28",
    time: "11:10 AM",
    read: true,
    icon: CalendarDays,
  },
];

const categoryStyles = {
  Leave: "bg-blue-50 text-blue-700",
  Employee: "bg-purple-50 text-purple-700",
  Request: "bg-amber-50 text-amber-700",
  Reminder: "bg-red-50 text-red-700",
  Training: "bg-green-50 text-green-700",
};

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const unreadCount = notifications.filter((item) => !item.read).length;
  const readCount = notifications.filter((item) => item.read).length;

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const matchesFilter =
        filter === "All" ||
        (filter === "Unread" && !item.read) ||
        (filter === "Read" && item.read);

      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.message.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [notifications, filter, search]);

  const markAsRead = (id) => {
    setNotifications((previous) =>
      previous.map((item) => (item.id === id ? { ...item, read: true } : item)),
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, read: true })),
    );
  };

  const deleteNotification = (id) => {
    setNotifications((previous) => previous.filter((item) => item.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#062B50]">Notifications</h1>
          <p className="text-sm text-gray-500 mt-1">
            Stay updated with the latest HRMS activities and announcements.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <CheckCheck size={17} />
            Mark all as read
          </button>

          <button
            onClick={clearAll}
            disabled={notifications.length === 0}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-50 text-red-600 rounded-lg text-sm font-medium hover:bg-red-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Trash2 size={17} />
            Clear all
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Notifications</p>
              <h2 className="text-2xl font-bold text-[#062B50] mt-2">
                {notifications.length}
              </h2>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Bell size={22} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Unread</p>
              <h2 className="text-2xl font-bold text-orange-600 mt-2">
                {unreadCount}
              </h2>
            </div>
            <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
              <Mail size={22} />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Read</p>
              <h2 className="text-2xl font-bold text-green-600 mt-2">
                {readCount}
              </h2>
            </div>
            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
              <CheckCheck size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Notifications List */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="p-5 border-b border-gray-100">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-[#062B50]">
                Recent Notifications
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                You have {unreadCount} unread notification
                {unreadCount !== 1 ? "s" : ""}.
              </p>
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search notifications..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
              />
            </div>
          </div>

          <div className="flex gap-2 mt-5">
            {["All", "Unread", "Read"].map((option) => (
              <button
                key={option}
                onClick={() => setFilter(option)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  filter === option
                    ? "bg-[#0B65A5] text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {option}
                {option === "Unread" && (
                  <span className="ml-2">{unreadCount}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div>
          {filteredNotifications.length === 0 ? (
            <div className="py-16 text-center">
              <div className="w-14 h-14 mx-auto bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                <Bell size={25} />
              </div>
              <h3 className="font-semibold text-gray-700 mt-4">
                No notifications found
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Try changing your search or filter.
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => {
              const Icon = notification.icon;

              return (
                <div
                  key={notification.id}
                  className={`flex items-start gap-4 p-5 border-b border-gray-100 last:border-b-0 transition ${
                    !notification.read ? "bg-blue-50/40" : "bg-white"
                  }`}
                >
                  <div className="relative shrink-0">
                    <div className="w-11 h-11 rounded-xl bg-gray-100 text-[#0B65A5] flex items-center justify-center">
                      <Icon size={21} />
                    </div>
                    {!notification.read && (
                      <span className="absolute -top-1 -right-1 w-3 h-3 bg-blue-600 border-2 border-white rounded-full" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={`text-sm ${notification.read ? "font-medium text-gray-700" : "font-bold text-[#062B50]"}`}
                      >
                        {notification.title}
                      </h3>
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryStyles[notification.category] || "bg-gray-100 text-gray-600"}`}
                      >
                        {notification.category}
                      </span>
                      {!notification.read && (
                        <span className="text-xs text-blue-600 font-medium">
                          New
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                      {notification.message}
                    </p>

                    <p className="text-xs text-gray-400 mt-2">
                      {notification.date} · {notification.time}
                    </p>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        title="Mark as read"
                        className="p-2 rounded-lg text-blue-600 hover:bg-blue-100"
                      >
                        <Check size={18} />
                      </button>
                    )}

                    <button
                      onClick={() => deleteNotification(notification.id)}
                      title="Delete notification"
                      className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 rounded-b-xl">
          <p className="text-xs text-gray-500">
            Showing {filteredNotifications.length} of {notifications.length}{" "}
            notifications
          </p>
        </div>
      </div>
    </div>
  );
}

export default Notifications;
