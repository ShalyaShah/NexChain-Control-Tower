import { useState, useEffect, useRef } from 'react';
import { Bell, Search, ChevronDown, Thermometer, Clock, ShieldAlert, Route, Check, X } from 'lucide-react';

type Severity = 'critical' | 'warning' | 'info';
type Category = 'temperature' | 'delay' | 'customs' | 'optimization';

interface Notification {
  id: string;
  category: Category;
  severity: Severity;
  shipmentId: string;
  message: string;
  timestamp: string;
  read: boolean;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    category: 'temperature',
    severity: 'critical',
    shipmentId: 'SHP-89234',
    message: 'Temperature excursion detected: -18°C (Limit: -20°C)',
    timestamp: '2 mins ago',
    read: false,
  },
  {
    id: 'n2',
    category: 'delay',
    severity: 'warning',
    shipmentId: 'SHP-89210',
    message: 'Flight delayed by 4 hours due to weather conditions',
    timestamp: '15 mins ago',
    read: false,
  },
  {
    id: 'n3',
    category: 'customs',
    severity: 'warning',
    shipmentId: 'SHP-89198',
    message: 'Shipment held at customs pending documentation',
    timestamp: '1 hour ago',
    read: false,
  },
  {
    id: 'n4',
    category: 'optimization',
    severity: 'info',
    shipmentId: 'SHP-89245',
    message: 'Alternative route available saving 2.5 hours',
    timestamp: '2 hours ago',
    read: true,
  },
  {
    id: 'n5',
    category: 'temperature',
    severity: 'critical',
    shipmentId: 'SHP-89150',
    message: 'Cooling unit failure reported at transit hub',
    timestamp: '3 hours ago',
    read: true,
  },
];

export function Topbar({ userRole = 'client' }: { userRole?: string }) {
  const [notifications, setNotifications] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAsRead = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const removeNotification = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getSeverityColor = (severity: Severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-50 text-red-600 border-red-100';
      case 'warning': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'info': return 'bg-blue-50 text-blue-600 border-blue-100';
    }
  };

  const getSeverityDot = (severity: Severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'warning': return 'bg-amber-500';
      case 'info': return 'bg-blue-500';
    }
  };

  const getCategoryIcon = (category: Category, severity: Severity) => {
    const colorClass = severity === 'critical' ? 'text-red-600' : severity === 'warning' ? 'text-amber-600' : 'text-blue-600';
    switch (category) {
      case 'temperature': return <Thermometer className={`w-4 h-4 ${colorClass}`} />;
      case 'delay': return <Clock className={`w-4 h-4 ${colorClass}`} />;
      case 'customs': return <ShieldAlert className={`w-4 h-4 ${colorClass}`} />;
      case 'optimization': return <Route className={`w-4 h-4 ${colorClass}`} />;
    }
  };
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search shipments, orders, or alerts..." 
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-50 text-amber-700 rounded-md border border-amber-200 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
          2 Active Alerts
        </div>

        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-full hover:bg-slate-100"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            )}
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-96 bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">Notifications</h3>
                  {unreadCount > 0 && (
                    <span className="px-2 py-0.5 text-xs font-medium bg-indigo-100 text-indigo-700 rounded-full">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button 
                    onClick={markAllAsRead}
                    className="text-xs font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
                  >
                    Mark all as read
                  </button>
                )}
              </div>
              
              <div className="max-h-[400px] overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-slate-500 text-sm">
                    No notifications right now.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {notifications.slice(0, 10).map((notification) => (
                      <div 
                        key={notification.id} 
                        className={`p-4 hover:bg-slate-50 transition-colors cursor-pointer group relative ${!notification.read ? 'bg-indigo-50/30' : ''}`}
                      >
                        {!notification.read && (
                          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-indigo-500" />
                        )}
                        <div className="flex gap-3">
                          <div className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center ${getSeverityColor(notification.severity)}`}>
                            {getCategoryIcon(notification.category, notification.severity)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <div className="flex items-center gap-2">
                                <span className={`w-1.5 h-1.5 rounded-full ${getSeverityDot(notification.severity)}`} />
                                <span className="text-xs font-semibold text-slate-900">{notification.shipmentId}</span>
                              </div>
                              <span className="text-xs text-slate-500 whitespace-nowrap">{notification.timestamp}</span>
                            </div>
                            <p className="text-sm text-slate-600 line-clamp-2 leading-snug">
                              {notification.message}
                            </p>
                            <div className="mt-2 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="text-xs font-medium text-indigo-600 hover:text-indigo-700">
                                View Shipment
                              </button>
                              {!notification.read && (
                                <button 
                                  onClick={(e) => markAsRead(notification.id, e)}
                                  className="text-xs font-medium text-slate-500 hover:text-slate-700 flex items-center gap-1"
                                >
                                  <Check className="w-3 h-3" /> Mark read
                                </button>
                              )}
                            </div>
                          </div>
                          <button 
                            onClick={(e) => removeNotification(notification.id, e)}
                            className="shrink-0 p-1 text-slate-400 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity rounded-md hover:bg-slate-200 self-start"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="p-2 border-t border-slate-100 bg-slate-50/50">
                <button className="w-full py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors text-center rounded-md hover:bg-slate-100">
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-slate-200 mx-2" />

        <button className="flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900">
          <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
            {userRole === 'internal' ? 'OA' : 'JD'}
          </div>
          <span>{userRole === 'internal' ? 'Ops Admin' : 'Jane Doe'}</span>
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </button>
      </div>
    </header>
  );
}
