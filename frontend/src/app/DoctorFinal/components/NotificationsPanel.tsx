import { useState } from "react";
import { 
  Bell, 
  FileText, 
  UserCheck, 
  AlertCircle, 
  CheckCircle, 
  Clock,
  X,
  Search,
  Filter,
  Check,
  Archive,
  Trash2,
  Settings as SettingsIcon
} from "lucide-react";
import { toast } from "sonner";

interface Notification {
  id: string;
  type: "approval" | "urgent" | "info" | "success" | "warning";
  title: string;
  message: string;
  time: string;
  actionRequired?: boolean;
  read?: boolean;
  priority: "high" | "medium" | "low";
}

interface NotificationsPanelProps {
  onClose?: () => void;
}

export function NotificationsPanel({ onClose }: NotificationsPanelProps) {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "approval",
      title: "Prescription Approval Required",
      message: "Patient John Smith's prescription for Metformin requires your approval",
      time: "5 min ago",
      actionRequired: true,
      read: false,
      priority: "high"
    },
    {
      id: "2",
      type: "urgent",
      title: "Critical Lab Results",
      message: "Maria Garcia's blood glucose levels are critically high (450 mg/dL)",
      time: "15 min ago",
      actionRequired: true,
      read: false,
      priority: "high"
    },
    {
      id: "3",
      type: "warning",
      title: "Drug Interaction Alert",
      message: "Potential interaction detected for patient Robert Wilson",
      time: "30 min ago",
      actionRequired: true,
      read: false,
      priority: "medium"
    },
    {
      id: "4",
      type: "info",
      title: "Appointment Reminder",
      message: "You have 3 appointments scheduled for tomorrow",
      time: "1 hour ago",
      actionRequired: false,
      read: true,
      priority: "low"
    },
    {
      id: "5",
      type: "success",
      title: "Lab Results Available",
      message: "Blood work results are ready for Sarah Johnson",
      time: "2 hours ago",
      actionRequired: false,
      read: true,
      priority: "medium"
    },
    {
      id: "6",
      type: "approval",
      title: "Appointment Request",
      message: "New appointment request from Emily Rodriguez for next week",
      time: "3 hours ago",
      actionRequired: true,
      read: false,
      priority: "medium"
    },
    {
      id: "7",
      type: "info",
      title: "System Maintenance",
      message: "Scheduled system maintenance tonight from 2-4 AM",
      time: "1 day ago",
      actionRequired: false,
      read: true,
      priority: "low"
    }
  ]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "approval":
        return <UserCheck className="h-4 w-4" />;
      case "urgent":
        return <AlertCircle className="h-4 w-4" />;
      case "warning":
        return <AlertCircle className="h-4 w-4" />;
      case "info":
        return <Bell className="h-4 w-4" />;
      case "success":
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "approval":
        return "#4B7486";
      case "urgent":
        return "#dc3545";
      case "warning":
        return "#ffc107";
      case "info":
        return "#A4C086";
      case "success":
        return "#28a745";
      default:
        return "#A4C086";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "#dc3545";
      case "medium":
        return "#ffc107";
      case "low":
        return "#28a745";
      default:
        return "#6c757d";
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchTerm.toLowerCase());
    
    switch (activeTab) {
      case "unread":
        return !notification.read && matchesSearch;
      case "urgent":
        return (notification.type === "urgent" || notification.type === "warning") && matchesSearch;
      case "approvals":
        return notification.actionRequired && matchesSearch;
      default:
        return matchesSearch;
    }
  });

  const handleNotificationAction = (notificationId: string, action: "approve" | "review" | "later" | "dismiss") => {
    setNotifications(prev => prev.map(notification => 
      notification.id === notificationId 
        ? { ...notification, read: true, actionRequired: action === "later" ? true : false }
        : notification
    ));

    switch (action) {
      case "approve":
        toast.success("Prescription approved successfully");
        break;
      case "review":
        toast.info("Opening detailed review...");
        break;
      case "later":
        toast.info("Marked for later review");
        break;
      case "dismiss":
        toast.success("Notification dismissed");
        break;
    }
  };

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => prev.map(notification => 
      notification.id === notificationId ? { ...notification, read: true } : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notification => ({ ...notification, read: true })));
    toast.success("All notifications marked as read");
  };

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== notificationId));
    toast.success("Notification deleted");
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const urgentCount = notifications.filter(n => n.type === "urgent" || n.type === "warning").length;
  const approvalCount = notifications.filter(n => n.actionRequired).length;

  const NotificationCard = ({ notification }: { notification: Notification }) => (
    <div 
      className={`flex items-start space-x-3 p-3 lg:p-4 rounded-lg border transition-all shadow-sm ${
        notification.read ? 'bg-white/80' : 'bg-[rgba(164,192,134,0.1)] border-[#A4C086]'
      }`}
      style={{ 
        borderColor: notification.actionRequired ? getNotificationColor(notification.type) : notification.read ? '#e5e7eb' : '#A4C086'
      }}
    >
      <div 
        className="flex-shrink-0 p-1.5 lg:p-2 rounded-full"
        style={{ backgroundColor: getNotificationColor(notification.type), color: 'white' }}
      >
        {getNotificationIcon(notification.type)}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between">
          <div className="flex-1 pr-2">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-1">
              <h4 className={`font-medium text-sm lg:text-base ${notification.read ? 'text-gray-700' : 'text-gray-900'}`}>
                {notification.title}
              </h4>
              <div className="flex items-center gap-2">
                <span 
                  className="px-2 py-1 text-xs border rounded-md"
                  style={{ 
                    borderColor: getPriorityColor(notification.priority),
                    color: getPriorityColor(notification.priority),
                    backgroundColor: 'transparent'
                  }}
                >
                  {notification.priority}
                </span>
                {!notification.read && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                )}
              </div>
            </div>
            <p className="text-xs lg:text-sm text-gray-600 mb-2 leading-relaxed">{notification.message}</p>
            <div className="flex items-center text-xs text-gray-500">
              <Clock className="h-3 w-3 mr-1" />
              {notification.time}
            </div>
          </div>
          <div className="flex items-center space-x-1">
            {!notification.read && (
              <button 
                className="h-7 w-7 lg:h-8 lg:w-8 p-0 flex items-center justify-center hover:bg-gray-100 rounded-md transition-colors"
                onClick={() => markAsRead(notification.id)}
              >
                <Check className="h-3 w-3" />
              </button>
            )}
            <button 
              className="h-7 w-7 lg:h-8 lg:w-8 p-0 flex items-center justify-center text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
              onClick={() => deleteNotification(notification.id)}
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        </div>
        {notification.actionRequired && (
          <div className="flex flex-col sm:flex-row gap-2 mt-3">
            <button 
              className="px-3 py-1.5 text-xs lg:text-sm text-white rounded-lg hover:opacity-90 transition-opacity font-medium shadow-sm"
              style={{ backgroundColor: getNotificationColor(notification.type) }}
              onClick={() => handleNotificationAction(
                notification.id, 
                notification.type === "approval" ? "approve" : "review"
              )}
            >
              {notification.type === "approval" ? "Approve" : "Review"}
            </button>
            <button 
              className="px-3 py-1.5 text-xs lg:text-sm border border-gray-300 bg-white rounded-lg hover:bg-gray-50 hover:shadow-sm transition-all font-medium"
              onClick={() => handleNotificationAction(notification.id, "later")}
            >
              Later
            </button>
            <button 
              className="px-3 py-1.5 text-xs lg:text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors font-medium"
              onClick={() => handleNotificationAction(notification.id, "dismiss")}
            >
              Dismiss
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const TabButton = ({ 
    value, 
    isActive, 
    label, 
    count, 
    badgeColor 
  }: { 
    value: string;
    isActive: boolean;
    label: string;
    count?: number;
    badgeColor?: string;
  }) => (
    <button
      className={`flex items-center space-x-1 lg:space-x-2 px-2 lg:px-4 py-2 text-xs lg:text-sm font-medium rounded-lg transition-colors ${
        isActive 
          ? 'text-white border-b-2' 
          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
      }`}
      style={isActive ? { backgroundColor: '#4B7486', borderBottomColor: '#A4C086' } : {}}
      onClick={() => setActiveTab(value)}
    >
      <span>{label}</span>
      {count !== undefined && count > 0 && (
        <span 
          className="px-1.5 lg:px-2 py-0.5 lg:py-1 text-xs rounded-full text-white"
          style={{ backgroundColor: badgeColor || '#6b7280' }}
        >
          {count}
        </span>
      )}
    </button>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-2 lg:p-4">
      <div className="w-full max-w-sm sm:max-w-2xl lg:max-w-4xl h-[95vh] lg:h-[90vh] bg-white/90 backdrop-blur-sm rounded-lg border border-[#092d13]/20 shadow-[8px_8px_4px_0px_rgba(0,0,0,0.15)] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 lg:p-6 border-b border-[#092d13]/15 bg-[rgba(164,192,134,0.1)]">
          <div className="flex items-center space-x-2">
            <Bell className="h-5 w-5 lg:h-6 lg:w-6" style={{ color: '#4B7486' }} />
            <h2 className="text-lg lg:text-xl font-medium text-black">Notifications</h2>
            {unreadCount > 0 && (
              <span 
                className="px-2 py-1 text-xs rounded-full text-white font-medium"
                style={{ backgroundColor: '#dc3545' }}
              >
                {unreadCount} unread
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <button
              className={`hidden sm:flex items-center space-x-2 px-3 py-1.5 text-xs lg:text-sm border rounded-lg transition-colors font-medium ${
                unreadCount === 0 
                  ? 'text-gray-400 border-gray-200 cursor-not-allowed bg-gray-50' 
                  : 'text-white border-[#4B7486] hover:opacity-90'
              }`}
              style={unreadCount > 0 ? { backgroundColor: '#4B7486' } : {}}
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
            >
              <Check className="h-3 w-3 lg:h-4 lg:w-4" />
              <span>Mark All Read</span>
            </button>
            <button 
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              onClick={onClose}
            >
              <X className="h-4 w-4 lg:h-5 lg:w-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="p-3 lg:p-4 border-b border-[#092d13]/15 bg-[rgba(164,192,134,0.05)]">
          <div className="flex flex-col sm:flex-row items-center gap-3 lg:gap-4">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search notifications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-white/80 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#4B7486] focus:border-[#4B7486] outline-none shadow-sm"
              />
            </div>
            <button className="hidden lg:flex items-center space-x-2 px-3 py-2 text-sm border border-gray-300 bg-white/80 rounded-lg hover:bg-white hover:shadow-sm transition-all">
              <Filter className="h-4 w-4 text-gray-600" />
              <span className="text-gray-700 font-medium">Filter</span>
            </button>
            {/* Mobile Mark All Read */}
            <button
              className={`sm:hidden flex items-center space-x-2 px-3 py-2 text-xs border rounded-lg transition-colors font-medium ${
                unreadCount === 0 
                  ? 'text-gray-400 border-gray-200 cursor-not-allowed bg-gray-50' 
                  : 'text-white border-[#4B7486]'
              }`}
              style={unreadCount > 0 ? { backgroundColor: '#4B7486' } : {}}
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
            >
              <Check className="h-3 w-3" />
              <span>Mark All</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-[#092d13]/15 px-3 lg:px-4 bg-white/60">
          <div className="flex space-x-1 overflow-x-auto">
            <TabButton
              value="all"
              isActive={activeTab === "all"}
              label="All"
              count={notifications.length}
            />
            <TabButton
              value="unread"
              isActive={activeTab === "unread"}
              label="Unread"
              count={unreadCount}
              badgeColor="#dc3545"
            />
            <TabButton
              value="urgent"
              isActive={activeTab === "urgent"}
              label="Urgent"
              count={urgentCount}
              badgeColor="#ffc107"
            />
            <TabButton
              value="approvals"
              isActive={activeTab === "approvals"}
              label="Approvals"
              count={approvalCount}
              badgeColor="#4B7486"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-hidden bg-white/40">
          <div className="h-full overflow-y-auto">
            <div className="p-3 lg:p-4 space-y-3">
              {filteredNotifications.length === 0 ? (
                <div className="text-center py-8">
                  {activeTab === "unread" ? (
                    <>
                      <CheckCircle className="h-10 w-10 lg:h-12 lg:w-12 text-green-400 mx-auto mb-4" />
                      <h3 className="text-base lg:text-lg font-medium text-gray-900 mb-2">All caught up!</h3>
                      <p className="text-sm text-gray-500">No unread notifications</p>
                    </>
                  ) : activeTab === "urgent" ? (
                    <>
                      <CheckCircle className="h-10 w-10 lg:h-12 lg:w-12 text-green-400 mx-auto mb-4" />
                      <h3 className="text-base lg:text-lg font-medium text-gray-900 mb-2">No urgent notifications</h3>
                      <p className="text-sm text-gray-500">All urgent matters have been addressed</p>
                    </>
                  ) : activeTab === "approvals" ? (
                    <>
                      <CheckCircle className="h-10 w-10 lg:h-12 lg:w-12 text-green-400 mx-auto mb-4" />
                      <h3 className="text-base lg:text-lg font-medium text-gray-900 mb-2">No pending approvals</h3>
                      <p className="text-sm text-gray-500">All approval requests have been handled</p>
                    </>
                  ) : (
                    <>
                      <Bell className="h-10 w-10 lg:h-12 lg:w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-base lg:text-lg font-medium text-gray-900 mb-2">No notifications</h3>
                      <p className="text-sm text-gray-500">You&apos;re all caught up!</p>
                    </>
                  )}
                </div>
              ) : activeTab === "approvals" ? (
                filteredNotifications.map((notification) => (
                  <div 
                    key={notification.id}
                    className={`flex items-start space-x-3 p-3 lg:p-4 rounded-lg border ${
                      notification.read ? 'bg-white' : 'bg-blue-50'
                    }`}
                    style={{ 
                      borderColor: getNotificationColor(notification.type)
                    }}
                  >
                    <div 
                      className="flex-shrink-0 p-1.5 lg:p-2 rounded-full"
                      style={{ backgroundColor: getNotificationColor(notification.type), color: 'white' }}
                    >
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 pr-2">
                          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-1">
                            <h4 className={`font-medium text-sm lg:text-base ${notification.read ? 'text-gray-700' : 'text-gray-900'}`}>
                              {notification.title}
                            </h4>
                            <span 
                              className="px-2 py-1 text-xs rounded-md text-white w-fit"
                              style={{ backgroundColor: '#4B7486' }}
                            >
                              APPROVAL REQUIRED
                            </span>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            )}
                          </div>
                          <p className="text-xs lg:text-sm text-gray-600 mb-2 leading-relaxed">{notification.message}</p>
                          <div className="flex items-center text-xs text-gray-500">
                            <Clock className="h-3 w-3 mr-1" />
                            {notification.time}
                          </div>
                        </div>
                        <div className="flex items-center space-x-1">
                          {!notification.read && (
                            <button 
                              className="h-7 w-7 lg:h-8 lg:w-8 p-0 flex items-center justify-center hover:bg-gray-100 rounded-md transition-colors"
                              onClick={() => markAsRead(notification.id)}
                            >
                              <Check className="h-3 w-3" />
                            </button>
                          )}
                          <button 
                            className="h-7 w-7 lg:h-8 lg:w-8 p-0 flex items-center justify-center text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md transition-colors"
                            onClick={() => deleteNotification(notification.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2 mt-3">
                        <button 
                          className="px-3 py-1.5 text-xs lg:text-sm text-white rounded-md hover:opacity-90 transition-opacity"
                          style={{ backgroundColor: '#28a745' }}
                          onClick={() => handleNotificationAction(notification.id, "approve")}
                        >
                          Approve
                        </button>
                        <button 
                          className="px-3 py-1.5 text-xs lg:text-sm bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                          onClick={() => handleNotificationAction(notification.id, "dismiss")}
                        >
                          Reject
                        </button>
                        <button 
                          className="px-3 py-1.5 text-xs lg:text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                          onClick={() => handleNotificationAction(notification.id, "later")}
                        >
                          Later
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                filteredNotifications.map((notification) => (
                  <NotificationCard key={notification.id} notification={notification} />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}