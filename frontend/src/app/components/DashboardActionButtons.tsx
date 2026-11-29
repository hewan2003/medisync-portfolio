'use client'

import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Pill, 
  Bell,
  Plus
} from "lucide-react";

interface DashboardActionButtonsProps {
  onPrescribeMedication?: () => void;
  onViewNotifications?: () => void;
  unreadNotifications?: number;
  className?: string;
}

export function DashboardActionButtons({ 
  onPrescribeMedication,
  onViewNotifications,
  unreadNotifications = 5,
  className = ""
}: DashboardActionButtonsProps) {
  const [isHovering, setIsHovering] = useState<string | null>(null);

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Prescribe Medication Button */}
      <Button
        onClick={onPrescribeMedication}
        className="flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-200 shadow-sm hover:shadow-md"
        style={{ 
          backgroundColor: '#4B7486',
          color: 'white',
          border: 'none'
        }}
        onMouseEnter={() => setIsHovering('prescribe')}
        onMouseLeave={() => setIsHovering(null)}
      >
        <div 
          className="p-1.5 rounded-full transition-all duration-200"
          style={{ 
            backgroundColor: isHovering === 'prescribe' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)'
          }}
        >
          <Pill className="h-4 w-4" />
        </div>
        <span>Prescribe Medication</span>
      </Button>

      {/* Notification Button */}
      <div className="relative">
        <Button
          onClick={onViewNotifications}
          variant="outline"
          size="sm"
          className="relative p-3 rounded-full border-2 transition-all duration-200 shadow-sm hover:shadow-md"
          style={{ 
            borderColor: '#A4C086',
            backgroundColor: 'white',
            color: '#A4C086'
          }}
          onMouseEnter={() => setIsHovering('notifications')}
          onMouseLeave={() => setIsHovering(null)}
        >
          <Bell 
            className={`h-5 w-5 transition-all duration-200 ${
              isHovering === 'notifications' ? 'scale-110' : 'scale-100'
            }`} 
          />
          
          {/* Notification Badge */}
          {unreadNotifications > 0 && (
            <Badge 
              className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center text-xs font-semibold border-2 border-white"
              style={{ 
                backgroundColor: '#dc3545',
                color: 'white'
              }}
            >
              {unreadNotifications > 9 ? '9+' : unreadNotifications}
            </Badge>
          )}
        </Button>
      </div>
    </div>
  );
}

// Alternative compact version for smaller spaces
export function CompactActionButtons({ 
  onPrescribeMedication,
  onViewNotifications,
  unreadNotifications = 5,
  className = ""
}: DashboardActionButtonsProps) {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      {/* Compact Prescribe Button */}
      <Button
        onClick={onPrescribeMedication}
        size="sm"
        className="flex items-center space-x-1 px-3 py-2 rounded-lg font-medium transition-all duration-200"
        style={{ 
          backgroundColor: '#4B7486',
          color: 'white',
          border: 'none'
        }}
      >
        <Pill className="h-4 w-4" />
        <span className="hidden sm:inline">Prescribe</span>
      </Button>

      {/* Compact Notification Button */}
      <div className="relative">
        <Button
          onClick={onViewNotifications}
          variant="outline"
          size="sm"
          className="relative p-2 rounded-lg border transition-all duration-200"
          style={{ 
            borderColor: '#A4C086',
            backgroundColor: 'white',
            color: '#A4C086'
          }}
        >
          <Bell className="h-4 w-4" />
          
          {unreadNotifications > 0 && (
            <Badge 
              className="absolute -top-1 -right-1 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs font-semibold border border-white"
              style={{ 
                backgroundColor: '#dc3545',
                color: 'white'
              }}
            >
              {unreadNotifications > 9 ? '9' : unreadNotifications}
            </Badge>
          )}
        </Button>
      </div>
    </div>
  );
}

// Floating Action Button style version
export function FloatingActionButtons({ 
  onPrescribeMedication,
  onViewNotifications,
  unreadNotifications = 5,
  className = ""
}: DashboardActionButtonsProps) {
  return (
    <div className={`fixed bottom-6 right-6 flex flex-col space-y-3 z-50 ${className}`}>
      {/* Floating Notification Button */}
      <div className="relative">
        <Button
          onClick={onViewNotifications}
          className="h-12 w-12 rounded-full shadow-lg transition-all duration-200 hover:shadow-xl"
          style={{ 
            backgroundColor: '#A4C086',
            color: 'white',
            border: 'none'
          }}
        >
          <Bell className="h-5 w-5" />
          
          {unreadNotifications > 0 && (
            <Badge 
              className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs font-semibold border-2 border-white"
              style={{ 
                backgroundColor: '#dc3545',
                color: 'white'
              }}
            >
              {unreadNotifications > 9 ? '9' : unreadNotifications}
            </Badge>
          )}
        </Button>
      </div>

      {/* Floating Prescribe Button */}
      <Button
        onClick={onPrescribeMedication}
        className="h-14 w-14 rounded-full shadow-lg transition-all duration-200 hover:shadow-xl"
        style={{ 
          backgroundColor: '#4B7486',
          color: 'white',
          border: 'none'
        }}
      >
        <Plus className="h-6 w-6" />
      </Button>
    </div>
  );
}