
import { ProfileStatus } from "./ProfileStatus";
import { BloodPressureChart } from "./BloodPressureChart";
import { CallHistory } from "./CallHistory";
import { UpcomingConsultations } from "./UpcomingConsultations";
import DiabetesTracker from "./DiabetesTracker";

export function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-medium">Good afternoon, John! 👋</h1>
        <p className="text-muted-foreground mt-1">Here's your health overview for today</p>
      </div>
      
      {/* Top Section - Profile and Blood Pressure */}
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <ProfileStatus />
        </div>
        <div className="lg:col-span-2">
          <BloodPressureChart />
        </div>
      </div>
      
      {/* Health Trackers Section */}
      <div className="grid gap-8 lg:grid-cols-2">
        <DiabetesTracker />
        
      </div>
      
      {/* Upcoming Consultations - Full Width for Emphasis */}
      <UpcomingConsultations />
      
      {/* Recent Call History */}
      <CallHistory />
    </div>
  );
}