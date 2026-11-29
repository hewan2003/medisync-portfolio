import { useState } from "react";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ScrollArea } from "./ui/scroll-area";
import { 
  Bell, 
  Activity, 
  Calendar, 
  Heart, 
  Droplets, 
  Clock, 
  CheckCircle,
  X,
  Pill,
  TrendingUp,
  Apple
} from "lucide-react";

interface Notification {
  id: string;
  type: "health_reminder" | "appointment" | "medication" | "health_tip";
  title: string;
  message: string;
  time: string;
  priority: "high" | "medium" | "low";
  read: boolean;
  actionable?: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "health_reminder",
    title: "Time for Blood Glucose Check",
    message: "It's time for your evening blood glucose measurement. Don't forget to log it in your diabetes tracker.",
    time: "5 minutes ago",
    priority: "high",
    read: false,
    actionable: true
  },
  {
    id: "2",
    type: "appointment",
    title: "Upcoming Consultation Tomorrow",
    message: "Dr. Sarah Johnson - Cardiology consultation scheduled for tomorrow at 2:00 PM at RAK Medical Hospital.",
    time: "2 hours ago",
    priority: "medium",
    read: false,
    actionable: true
  },
  {
    id: "3",
    type: "medication",
    title: "Medication Reminder",
    message: "Time to take your evening Metformin (500mg). Remember to take it with food to reduce stomach upset.",
    time: "30 minutes ago",
    priority: "high",
    read: false,
    actionable: true
  },
  {
    id: "4",
    type: "health_tip",
    title: "Stay Hydrated",
    message: "Great progress on your glucose control! Remember to drink 8-10 glasses of water daily to support your kidney health.",
    time: "1 hour ago",
    priority: "low",
    read: true,
    actionable: false
  },
  {
    id: "5",
    type: "health_reminder",
    title: "Blood Pressure Check Due",
    message: "Your morning blood pressure reading is due. Keep up the great work with your daily monitoring routine!",
    time: "3 hours ago",
    priority: "medium",
    read: false,
    actionable: true
  },
  {
    id: "6",
    type: "health_tip",
    title: "Healthy Eating Tip",
    message: "Try adding more leafy greens to your meals. Spinach and kale are excellent for blood sugar management.",
    time: "6 hours ago",
    priority: "low",
    read: true,
    actionable: false
  },
  {
    id: "7",
    type: "appointment",
    title: "Lab Results Available",
    message: "Your recent lab results from Dr. Michael Chen are now available in your medical records.",
    time: "1 day ago",
    priority: "medium",
    read: false,
    actionable: true
  }
];

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const dismissNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "health_reminder":
        return <Activity className="h-4 w-4" />;
      case "appointment":
        return <Calendar className="h-4 w-4" />;
      case "medication":
        return <Pill className="h-4 w-4" />;
      case "health_tip":
        return <Heart className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const getNotificationColor = (type: string, priority: string) => {
    if (priority === "high") return "text-red-600 bg-red-50";
    if (type === "health_reminder") return "text-primary bg-primary/10";
    if (type === "appointment") return "text-blue-600 bg-blue-50";
    if (type === "medication") return "text-purple-600 bg-purple-50";
    return "text-accent-foreground bg-accent/20";
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive" className="text-xs">High</Badge>;
      case "medium":
        return <Badge variant="secondary" className="text-xs bg-accent/30 text-accent-foreground">Medium</Badge>;
      default:
        return <Badge variant="outline" className="text-xs">Low</Badge>;
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="sm" className="relative h-8 w-8 sm:h-9 sm:w-9 p-0">
          <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
          {unreadCount > 0 && (
            <Badge 
              variant="destructive" 
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs font-medium flex items-center justify-center"
            >
              {unreadCount > 9 ? "9+" : unreadCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 sm:w-96 p-0 mr-4" align="end">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base font-medium">Notifications</h3>
            {unreadCount > 0 && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={markAllAsRead}
                className="text-xs text-primary hover:text-primary/80"
              >
                Mark all as read
              </Button>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            Stay on top of your health with personalized reminders
          </p>
        </div>
        
        <ScrollArea className="h-[400px]">
          <div className="p-2">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <CheckCircle className="h-12 w-12 text-muted-foreground/50 mb-3" />
                <p className="text-sm text-muted-foreground">All caught up!</p>
                <p className="text-xs text-muted-foreground">No new notifications</p>
              </div>
            ) : (
              <div className="space-y-2">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-3 rounded-lg border transition-colors ${
                      !notification.read 
                        ? "bg-muted/30 border-border" 
                        : "bg-transparent border-transparent hover:bg-muted/20"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 rounded-full ${getNotificationColor(notification.type, notification.priority)}`}>
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h4 className="text-sm font-medium leading-tight">{notification.title}</h4>
                          <div className="flex items-center gap-1 shrink-0">
                            {getPriorityBadge(notification.priority)}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => dismissNotification(notification.id)}
                              className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground"
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground leading-snug mb-2">
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {notification.time}
                          </div>
                          <div className="flex items-center gap-2">
                            {!notification.read && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => markAsRead(notification.id)}
                                className="h-6 text-xs text-primary hover:text-primary/80 px-2"
                              >
                                Mark as read
                              </Button>
                            )}
                            {notification.actionable && (
                              <Button
                                size="sm"
                                className="h-6 text-xs px-3"
                              >
                                Take Action
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ScrollArea>
        
        {notifications.length > 0 && (
          <>
            <Separator />
            <div className="p-3">
              <Button variant="outline" size="sm" className="w-full text-sm">
                View All Notifications
              </Button>
            </div>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}