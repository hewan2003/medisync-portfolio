import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { UpcomingConsultations } from "./UpcomingConsultations";
import { CallHistory } from "./CallHistory";
import { ConsultationCalendar } from "./ConsultationCalendar";
import { ConsultationStats } from "./ConsultationStats";
import { Calendar, Clock, BarChart3, History } from "lucide-react";

export function ConsultationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1>Consultations</h1>
        <p className="text-muted-foreground">Manage your appointments and view consultation history</p>
      </div>
      
      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="upcoming" className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Upcoming
          </TabsTrigger>
          <TabsTrigger value="calendar" className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Calendar
          </TabsTrigger>
          <TabsTrigger value="history" className="flex items-center gap-2">
            <History className="h-4 w-4" />
            History
          </TabsTrigger>
          <TabsTrigger value="stats" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            Statistics
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="upcoming" className="mt-6">
          <UpcomingConsultations />
        </TabsContent>
        
        <TabsContent value="calendar" className="mt-6">
          <ConsultationCalendar />
        </TabsContent>
        
        <TabsContent value="history" className="mt-6">
          <div className="space-y-4">
            <h2>Consultation History</h2>
            <CallHistory />
          </div>
        </TabsContent>
        
        <TabsContent value="stats" className="mt-6">
          <ConsultationStats />
        </TabsContent>
      </Tabs>
    </div>
  );
}