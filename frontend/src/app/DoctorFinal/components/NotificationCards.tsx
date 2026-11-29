import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { toast } from "sonner";
import { 
  Bell, 
  FileText, 
  UserCheck, 
  AlertCircle, 
  CheckCircle, 
  Clock,
  X
} from "lucide-react";

interface Notification {
  id: string;
  type: "approval" | "urgent" | "info" | "success";
  title: string;
  message: string;
  time: string;
  actionRequired?: boolean;
}

interface NotificationCardsProps {
  notifications?: Notification[];
  onViewPatient?: (patientName: string) => void;
}

export function NotificationCards({ 
  notifications = [
    {
      id: "1",
      type: "approval",
      title: "Prescription Approval",
      message: "Patient John Smith's prescription requires your approval",
      time: "5 min ago",
      actionRequired: true
    },
    {
      id: "2",
      type: "urgent",
      title: "Lab Results",
      message: "Critical lab results for Maria Garcia need review",
      time: "15 min ago",
      actionRequired: true
    }
  ],
  onViewPatient
}: NotificationCardsProps) {
  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "approval":
        return <UserCheck className="h-5 w-5" />;
      case "urgent":
        return <AlertCircle className="h-5 w-5" />;
      case "info":
        return <Bell className="h-5 w-5" />;
      case "success":
        return <CheckCircle className="h-5 w-5" />;
      default:
        return <Bell className="h-5 w-5" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "approval":
        return "#4B7486";
      case "urgent":
        return "#dc3545";
      case "info":
        return "#A4C086";
      case "success":
        return "#28a745";
      default:
        return "#A4C086";
    }
  };

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <span>Notifications</span>
          <Badge variant="secondary" style={{ backgroundColor: '#A4C086', color: 'white' }}>
            {notifications.filter(n => n.actionRequired).length} pending
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {notifications.map((notification) => (
          <div 
            key={notification.id}
            className="flex items-start space-x-3 p-3 rounded-lg border"
            style={{ 
              backgroundColor: notification.actionRequired ? '#F9F9F9' : 'transparent',
              borderColor: notification.actionRequired ? getNotificationColor(notification.type) : '#e5e7eb'
            }}
          >
            <div 
              className="flex-shrink-0 p-1 rounded-full"
              style={{ backgroundColor: getNotificationColor(notification.type), color: 'white' }}
            >
              {getNotificationIcon(notification.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{notification.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                  <div className="flex items-center text-xs text-gray-500 mt-2">
                    <Clock className="h-3 w-3 mr-1" />
                    {notification.time}
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                  <X className="h-4 w-4" />
                </Button>
              </div>
              {notification.actionRequired && (
                <div className="flex space-x-2 mt-3">
                  <Button 
                    size="sm" 
                    style={{ backgroundColor: getNotificationColor(notification.type) }}
                    className="text-white"
                    onClick={() => {
                      if (notification.type === "approval") {
                        toast.success("Prescription approved successfully", {
                          description: "The prescription has been approved and sent to pharmacy."
                        });
                      } else {
                        // For lab results or other reviews, navigate to patient
                        const patientName = notification.message.includes("John Smith") ? "John Smith" : "Maria Garcia";
                        onViewPatient?.(patientName);
                      }
                    }}
                  >
                    {notification.type === "approval" ? "Approve" : "Review"}
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => {
                      toast.info("Reminder set", {
                        description: "You'll be reminded about this later."
                      });
                    }}
                  >
                    Later
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}