import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Calendar, MapPin, Phone, Mail, Heart, Shield, Clock } from "lucide-react";
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ProfileStatus() {
  return (
    <Card className="overflow-hidden">
      <div className="bg-gradient-to-br from-green-50 to-green-100 px-6 pt-6 pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Avatar className="h-16 w-16 border-4 border-white shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
                  alt="Patient"
                  className="h-full w-full object-cover"
                />
                <AvatarFallback>JS</AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 h-5 w-5 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <div>
              <h3 className="text-xl font-medium">John Smith</h3>
              <p className="text-sm text-muted-foreground">Patient ID: #12345</p>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                  <Heart className="h-3 w-3 mr-1" />
                  Excellent Health
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CardContent className="p-6 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-primary/5 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-full mx-auto mb-2">
              <Shield className="h-4 w-4 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground">Insurance</p>
            <p className="font-medium text-primary">Active</p>
          </div>
          <div className="bg-accent/20 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center w-8 h-8 bg-accent/40 rounded-full mx-auto mb-2">
              <Clock className="h-4 w-4 text-accent-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">Last Visit</p>
            <p className="font-medium text-accent-foreground">Dec 20</p>
          </div>
        </div>

        {/* Contact Information */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm uppercase tracking-wide text-muted-foreground">Contact Details</h4>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <div className="flex items-center justify-center w-8 h-8 bg-primary/10 rounded-full">
                <Phone className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">202-555-0142</p>
                <p className="text-xs text-muted-foreground">Primary</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <div className="flex items-center justify-center w-8 h-8 bg-accent/40 rounded-full">
                <Mail className="h-4 w-4 text-accent-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">john.smith@example.com</p>
                <p className="text-xs text-muted-foreground">Verified</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
              <div className="flex items-center justify-center w-8 h-8 bg-primary/20 rounded-full">
                <MapPin className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">San Francisco, CA</p>
                <p className="text-xs text-muted-foreground">Home Address</p>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Info */}
        <div className="pt-4 border-t space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Age</span>
            <span className="font-medium">34 years</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Blood Type</span>
            <span className="font-medium">O+</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Emergency Contact</span>
            <span className="font-medium">Jane Smith</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}