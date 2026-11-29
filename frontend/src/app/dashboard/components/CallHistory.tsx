import { API_BASE_URL } from "@/lib/api";
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Clock, Video, Phone } from 'lucide-react';


// ImageWithFallback component (if not already defined)
const ImageWithFallback = ({ src, alt, className, ...props }) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImgSrc(src);
    setHasError(false);
  }, [src]);

  const handleError = () => {
    setHasError(true);
  };

  if (!src || hasError) {
    return null; // This will make AvatarFallback show
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={handleError}
      {...props}
    />
  );
};

export function CallHistory() {
  const [callHistory, setCallHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Function to fetch call history from API
  const fetchCallHistory = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/patient/call_history`, {
        method: 'GET',
        credentials: 'include', // Include cookies and credentials
        headers: {
          'Content-Type': 'application/json',
          // Add authorization header if needed
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setCallHistory(data.call_history || []);
    } catch (err) {
      console.error('Error fetching call history:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchCallHistory();
  }, []);

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString();
    } catch {
      return dateString;
    }
  };

  // Format time for display
  const formatTime = (timeString) => {
    if (!timeString) return 'N/A';
    try {
      // If it's already formatted as HH:MM, return as is
      if (timeString.match(/^\d{2}:\d{2}$/)) {
        return timeString;
      }
      // Otherwise try to parse and format
      return new Date(`1970-01-01T${timeString}`).toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } catch {
      return timeString;
    }
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Consultations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center p-8">
            <div className="text-muted-foreground">Loading call history...</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Consultations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center p-8">
            <div className="text-red-500">Error loading call history: {error}</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (callHistory.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Consultations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center p-8">
            <div className="text-muted-foreground">No call history available</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Consultations</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {callHistory.map((call) => (
            <div key={call.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-4">
                <Avatar className="h-12 w-12">
                  <ImageWithFallback
                    src={call.doctor?.image}
                    alt={call.doctor?.name || 'Doctor'}
                    className="h-full w-full object-cover"
                  />
                  <AvatarFallback>
                    {call.doctor?.name 
                      ? call.doctor.name.split(' ').map(n => n[0]).join('')
                      : 'DR'
                    }
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4>{call.doctor?.name || 'Unknown Doctor'}</h4>
                  <p className="text-sm text-muted-foreground">
                    {call.doctor?.specialty || 'General Practice'}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6 text-sm">
                <div className="text-center">
                  <p>{formatDate(call.date)}</p>
                  <p className="text-muted-foreground">{formatTime(call.time)}</p>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{call.duration || '0 min'}</span>
                </div>
                
                <div className="flex items-center space-x-1">
                  {call.type === "video" ? (
                    <Video className="h-4 w-4 text-blue-500" />
                  ) : (
                    <Phone className="h-4 w-4 text-green-500" />
                  )}
                  <span className="capitalize">{call.type || 'unknown'}</span>
                </div>
                
                <Badge 
                  variant={call.status === "completed" ? "secondary" : "default"}
                  className={call.status === "completed" ? "bg-green-100 text-green-800" : ""}
                >
                  {call.status || 'unknown'}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
