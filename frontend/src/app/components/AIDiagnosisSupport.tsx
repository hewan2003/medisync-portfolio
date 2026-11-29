'use client'

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import { 
  Brain, 
  Stethoscope,
  AlertTriangle,
  Shield,
  Pill,
  RefreshCw,
  Target,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  Activity
} from "lucide-react";
import { toast } from "sonner";

interface DiagnosisSuggestion {
  condition: string;
  confidence: number;
  icd10Code?: string;
  reasoning: string;
}

interface TreatmentRecommendation {
  type: "medication" | "therapy" | "procedure" | "lifestyle";
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
}

interface RiskFlag {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  description: string;
  actionRequired: boolean;
}

interface AIDiagnosisSupportProps {
  patientId?: string;
  patientName?: string;
  lastAnalyzed?: string;
}

export function AIDiagnosisSupport({ 
  patientId = "12345",
  patientName = "Emily Rodriguez",
  lastAnalyzed = "2024-01-29T10:30:00Z"
}: AIDiagnosisSupportProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Mock AI analysis data
  const diagnosisSuggestions: DiagnosisSuggestion[] = [
    {
      condition: "Type 2 Diabetes Mellitus",
      confidence: 94,
      icd10Code: "E11",
      reasoning: "Based on elevated HbA1c (8.2%), fasting glucose levels, and patient symptoms"
    },
    {
      condition: "Diabetic Nephropathy",
      confidence: 76,
      icd10Code: "E11.2",
      reasoning: "Microalbuminuria detected in recent lab results with diabetes history"
    },
    {
      condition: "Hypertension",
      confidence: 68,
      icd10Code: "I10",
      reasoning: "Consistent elevated blood pressure readings over past 3 visits"
    }
  ];

  const treatmentRecommendations: TreatmentRecommendation[] = [
    {
      type: "medication",
      title: "Metformin Adjustment",
      description: "Consider increasing to 1000mg twice daily based on current glucose trends",
      priority: "high"
    },
    {
      type: "lifestyle",
      title: "Dietary Consultation",
      description: "Refer to dietitian for carbohydrate counting and meal planning",
      priority: "high"
    },
    {
      type: "procedure",
      title: "Ophthalmology Referral",
      description: "Annual diabetic eye screening due for comprehensive evaluation",
      priority: "medium"
    },
    {
      type: "therapy",
      title: "Blood Glucose Monitoring",
      description: "Increase monitoring frequency to 4x daily for 2 weeks",
      priority: "medium"
    }
  ];

  const riskFlags: RiskFlag[] = [
    {
      id: "1",
      type: "critical",
      title: "Rapid HbA1c Increase",
      description: "HbA1c increased from 7.1% to 8.2% in 3 months",
      actionRequired: true
    },
    {
      id: "2",
      type: "warning", 
      title: "Medication Adherence",
      description: "Patient reported missing doses 2-3 times per week",
      actionRequired: true
    },
    {
      id: "3",
      type: "info",
      title: "Family History Alert",
      description: "Strong family history of cardiovascular disease",
      actionRequired: false
    }
  ];

  const handleReAnalyze = async () => {
    setIsAnalyzing(true);
    
    try {
      // Simulate AI analysis
      await new Promise(resolve => setTimeout(resolve, 2500));
      toast.success("Analysis completed successfully");
    } catch (error) {
      toast.error("Failed to complete analysis");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "#A4C086";
    if (confidence >= 70) return "#4B7486";
    return "#092D13";
  };

  const getRiskFlagIcon = (type: string) => {
    switch (type) {
      case "critical": return <XCircle className="h-4 w-4" />;
      case "warning": return <AlertTriangle className="h-4 w-4" />;
      case "info": return <CheckCircle className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  const getRiskFlagColor = (type: string) => {
    switch (type) {
      case "critical": return "#dc3545";
      case "warning": return "#ffc107";
      case "info": return "#17a2b8";
      default: return "#6c757d";
    }
  };

  const getTreatmentIcon = (type: string) => {
    switch (type) {
      case "medication": return <Pill className="h-4 w-4" />;
      case "therapy": return <Activity className="h-4 w-4" />;
      case "procedure": return <Stethoscope className="h-4 w-4" />;
      case "lifestyle": return <Target className="h-4 w-4" />;
      default: return <CheckCircle className="h-4 w-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "#dc3545";
      case "medium": return "#4B7486";
      case "low": return "#A4C086";
      default: return "#A4C086";
    }
  };

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-6 w-6" style={{ color: '#4B7486' }} />
            <span>AI Diagnosis Support</span>
            <Badge variant="outline" className="ml-2" style={{ backgroundColor: '#A4C086', color: 'white', border: 'none' }}>
              Beta
            </Badge>
          </CardTitle>
          <Button
            onClick={handleReAnalyze}
            disabled={isAnalyzing}
            size="sm"
            variant="outline"
            style={{ borderColor: '#4B7486', color: '#4B7486' }}
          >
            <RefreshCw className={`mr-2 h-4 w-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
            {isAnalyzing ? "Analyzing..." : "Re-analyze"}
          </Button>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <Clock className="h-3 w-3" />
          <span>Last analyzed: {new Date(lastAnalyzed).toLocaleString()}</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Suggested Diagnoses */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Target className="h-5 w-5" style={{ color: '#A4C086' }} />
            <h3 className="font-semibold text-gray-900">Suggested Diagnoses</h3>
          </div>
          
          <div className="space-y-2">
            {diagnosisSuggestions.map((diagnosis, index) => (
              <div key={index} className="p-3 rounded-lg border border-gray-200">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h4 className="font-medium text-gray-900">{diagnosis.condition}</h4>
                      {diagnosis.icd10Code && (
                        <Badge variant="outline" className="text-xs">
                          {diagnosis.icd10Code}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{diagnosis.reasoning}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="text-right">
                      <div 
                        className="text-sm font-semibold"
                        style={{ color: getConfidenceColor(diagnosis.confidence) }}
                      >
                        {diagnosis.confidence}%
                      </div>
                      <div className="text-xs text-gray-500">confidence</div>
                    </div>
                    <div 
                      className="w-2 h-8 rounded-full"
                      style={{ 
                        backgroundColor: getConfidenceColor(diagnosis.confidence),
                        opacity: diagnosis.confidence / 100
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Treatment Recommendations */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Stethoscope className="h-5 w-5" style={{ color: '#4B7486' }} />
            <h3 className="font-semibold text-gray-900">Treatment Recommendations</h3>
          </div>
          
          <div className="grid grid-cols-1 gap-3">
            {treatmentRecommendations.map((treatment, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 rounded-lg" style={{ backgroundColor: '#F9F9F9' }}>
                <div 
                  className="flex-shrink-0 p-2 rounded-lg"
                  style={{ backgroundColor: getPriorityColor(treatment.priority) + "20" }}
                >
                  <div style={{ color: getPriorityColor(treatment.priority) }}>
                    {getTreatmentIcon(treatment.type)}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-medium text-gray-900">{treatment.title}</h4>
                    <Badge 
                      variant="outline" 
                      className="text-xs capitalize"
                      style={{ 
                        backgroundColor: getPriorityColor(treatment.priority) + "20",
                        color: getPriorityColor(treatment.priority),
                        borderColor: getPriorityColor(treatment.priority)
                      }}
                    >
                      {treatment.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{treatment.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Risk Flags */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5" style={{ color: '#dc3545' }} />
              <h3 className="font-semibold text-gray-900">Risk Flags</h3>
            </div>
            <Badge variant="outline" className="text-xs">
              {riskFlags.filter(flag => flag.actionRequired).length} require action
            </Badge>
          </div>
          
          <div className="space-y-2">
            {riskFlags.map((flag) => (
              <div 
                key={flag.id} 
                className="flex items-start space-x-3 p-3 rounded-lg border"
                style={{ 
                  borderColor: getRiskFlagColor(flag.type) + "40",
                  backgroundColor: getRiskFlagColor(flag.type) + "10"
                }}
              >
                <div style={{ color: getRiskFlagColor(flag.type) }}>
                  {getRiskFlagIcon(flag.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-medium text-gray-900">{flag.title}</h4>
                    {flag.actionRequired && (
                      <Badge variant="destructive" className="text-xs">
                        Action Required
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{flag.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 border-t">
          <div className="flex items-center space-x-3">
            <Button
              className="flex-1"
              style={{ backgroundColor: '#4B7486' }}
            >
              <Stethoscope className="mr-2 h-4 w-4" />
              Apply Suggestions
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              style={{ borderColor: '#A4C086', color: '#A4C086' }}
            >
              <Brain className="mr-2 h-4 w-4" />
              View Detailed Analysis
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}