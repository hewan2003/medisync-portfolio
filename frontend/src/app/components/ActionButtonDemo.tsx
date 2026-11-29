import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Separator } from "./ui/separator";
import { DashboardActionButtons, CompactActionButtons, FloatingActionButtons } from "./DashboardActionButtons";
import { AIDiagnosisSupport } from "./AIDiagnosisSupport";
import { toast } from "sonner";

export function ActionButtonsDemo() {
  const handlePrescribeMedication = () => {
    toast.success("Navigating to prescription form...");
  };

  const handleViewNotifications = () => {
    toast.info("Opening notifications panel...");
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-semibold text-gray-900">Healthcare Dashboard Components</h1>
          <p className="text-gray-600">AI diagnosis support and action buttons for modern medical interfaces</p>
        </div>

        {/* AI Diagnosis Support Demo */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>AI Diagnosis Support Card</CardTitle>
            <p className="text-sm text-gray-600">
              Comprehensive AI-powered diagnosis assistance with suggested conditions, treatment recommendations, and risk flags
            </p>
          </CardHeader>
          <CardContent>
            <AIDiagnosisSupport 
              patientName="Emily Rodriguez"
              patientId="EMR-2024-001"
            />
          </CardContent>
        </Card>

        {/* Action Buttons Demo */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Dashboard Action Buttons</CardTitle>
            <p className="text-sm text-gray-600">
              Multiple styles of action buttons for different dashboard layouts and use cases
            </p>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Standard Action Buttons */}
            <div className="space-y-3">
              <h3 className="font-medium text-gray-900">Standard Layout</h3>
              <p className="text-sm text-gray-600">Full-size buttons for main dashboard header</p>
              <div className="flex justify-center p-6 bg-white rounded-lg border border-gray-200">
                <DashboardActionButtons 
                  onPrescribeMedication={handlePrescribeMedication}
                  onViewNotifications={handleViewNotifications}
                  unreadNotifications={7}
                />
              </div>
            </div>

            <Separator />

            {/* Compact Action Buttons */}
            <div className="space-y-3">
              <h3 className="font-medium text-gray-900">Compact Layout</h3>
              <p className="text-sm text-gray-600">Space-efficient buttons for sidebar or smaller areas</p>
              <div className="flex justify-center p-6 bg-white rounded-lg border border-gray-200">
                <CompactActionButtons 
                  onPrescribeMedication={handlePrescribeMedication}
                  onViewNotifications={handleViewNotifications}
                  unreadNotifications={12}
                />
              </div>
            </div>

            <Separator />

            {/* Floating Action Buttons Demo */}
            <div className="space-y-3">
              <h3 className="font-medium text-gray-900">Floating Action Buttons</h3>
              <p className="text-sm text-gray-600">Fixed position buttons for quick access (check bottom right corner)</p>
              <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg border border-gray-200 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                  <div className="text-center">
                    <p className="font-medium">Dashboard Content Area</p>
                    <p className="text-sm">Floating buttons appear in bottom right</p>
                  </div>
                </div>
                <FloatingActionButtons 
                  onPrescribeMedication={handlePrescribeMedication}
                  onViewNotifications={handleViewNotifications}
                  unreadNotifications={3}
                  className="absolute bottom-4 right-4"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Color Palette Reference */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Medical Color Palette</CardTitle>
            <p className="text-sm text-gray-600">
              Color scheme used throughout the healthcare dashboard components
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center space-y-2">
                <div 
                  className="h-16 w-full rounded-lg border border-gray-200"
                  style={{ backgroundColor: '#A4C086' }}
                ></div>
                <div>
                  <p className="font-medium text-gray-900">#A4C086</p>
                  <p className="text-xs text-gray-500">Primary Green</p>
                </div>
              </div>
              
              <div className="text-center space-y-2">
                <div 
                  className="h-16 w-full rounded-lg border border-gray-200"
                  style={{ backgroundColor: '#4B7486' }}
                ></div>
                <div>
                  <p className="font-medium text-gray-900">#4B7486</p>
                  <p className="text-xs text-gray-500">Secondary Blue</p>
                </div>
              </div>
              
              <div className="text-center space-y-2">
                <div 
                  className="h-16 w-full rounded-lg border border-gray-200"
                  style={{ backgroundColor: '#092D13' }}
                ></div>
                <div>
                  <p className="font-medium text-gray-900">#092D13</p>
                  <p className="text-xs text-gray-500">Dark Green</p>
                </div>
              </div>
              
              <div className="text-center space-y-2">
                <div 
                  className="h-16 w-full rounded-lg border border-gray-200"
                  style={{ backgroundColor: '#dc3545' }}
                ></div>
                <div>
                  <p className="font-medium text-gray-900">#dc3545</p>
                  <p className="text-xs text-gray-500">Alert Red</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Usage Guidelines */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle>Usage Guidelines</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium text-gray-900">AI Diagnosis Support</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Display confidence scores for transparency</li>
                  <li>• Highlight high-risk findings prominently</li>
                  <li>• Provide clear treatment recommendations</li>
                  <li>• Include re-analysis functionality</li>
                  <li>• Show last analysis timestamp</li>
                </ul>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-medium text-gray-900">Action Buttons</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Use pill icon for medication actions</li>
                  <li>• Bell icon with badge for notifications</li>
                  <li>• Maintain consistent rounded shapes</li>
                  <li>• Follow medical color conventions</li>
                  <li>• Provide hover feedback</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}