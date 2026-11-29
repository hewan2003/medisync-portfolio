import { Card } from "./ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Heart, Brain } from "lucide-react";
import {PatientMedicalHistory} from "./PatientMedicalHistory";
import {PatientAIInsights} from "./PatientAIInsights";

export default function MainContentTabs({ patientId }: { patientId: string }) {
  return (
    <Card className="bg-white shadow-sm border border-gray-200">
      <Tabs defaultValue="medical-history" className="w-full">
        <div className="border-b border-gray-200 px-8 py-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md h-12">
            <TabsTrigger value="medical-history" className="flex items-center gap-2 px-6">
              <Heart className="h-4 w-4" />
              <span>Medical History</span>
            </TabsTrigger>
            <TabsTrigger value="ai-insights" className="flex items-center gap-2 px-6">
              <Brain className="h-4 w-4" />
              <span>AI Insights</span>
            </TabsTrigger>
          </TabsList>
        </div>
        <div className="p-8">
          <TabsContent value="medical-history">
            <PatientMedicalHistory patientId={patientId} />
          </TabsContent>
          <TabsContent value="ai-insights">
            <PatientAIInsights patientId={patientId} />
          </TabsContent>
        </div>
      </Tabs>
    </Card>
  );
}
