import { Bell, CheckCheck } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../hooks/useRedux";
import {
  clearNotifications,
  closeNotificationDropdown,
  markAsRead,
} from "../store/slice/notification.slice";

const NotificationDropdown = () => {
  const dispatch = useAppDispatch();

  const { notifications, unreadCount } = useAppSelector(
    (state) => state.notification,
  );

  return (
    <div className="absolute right-0 top-14 z-50 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
      <div className="flex items-center justify-between border-b p-4">
        <div>
          <h3 className="font-bold text-slate-800">Notifications</h3>
          <p className="text-xs text-slate-500">
            {unreadCount} unread notifications
          </p>
        </div>

        <button
          onClick={() => {
            dispatch(clearNotifications());
            dispatch(closeNotificationDropdown());
          }}
          className="text-xs font-semibold text-red-500 hover:text-red-700"
        >
          Clear all
        </button>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            <Bell className="mx-auto mb-2 text-slate-400" />
            No notifications yet
          </div>
        ) : (
          notifications.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                dispatch(markAsRead(item.id));
                dispatch(closeNotificationDropdown());
              }}
              className={`w-full border-b p-4 text-left transition hover:bg-slate-50 ${
                !item.read ? "bg-emerald-50/60" : "bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-slate-800">{item.title}</p>

                {!item.read && (
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                )}
              </div>

              <p className="mt-1 text-xs leading-5 text-slate-600">
                {item.message}
              </p>

              <p className="mt-2 text-[10px] text-slate-400">
                {new Date(item.createdAt).toLocaleString()}
              </p>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificationDropdown;
