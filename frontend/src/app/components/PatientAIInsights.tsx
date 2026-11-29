import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { 
  Brain,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Target,
  Activity,
  Heart,
  Pill,
  Calendar,
  ArrowRight,
  Lightbulb,
  Shield
} from "lucide-react";

interface AIInsight {
  id: string;
  type: "risk_prediction" | "medication_optimization" | "lifestyle_recommendation" | "treatment_adjustment" | "monitoring_alert";
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  confidence: number;
  category: string;
  actionable: boolean;
  evidencePoints: string[];
  recommendation?: string;
}

interface RiskScore {
  category: string;
  score: number;
  risk_level: "low" | "moderate" | "high";
  factors: string[];
}

interface PatientAIInsightsProps {
  patientId: string;
}

export function PatientAIInsights({ patientId }: PatientAIInsightsProps) {
  const aiInsights: AIInsight[] = [
    {
      id: "1",
      type: "risk_prediction",
      title: "Cardiovascular Risk Assessment",
      description: "Based on current glucose control, blood pressure, and lipid levels, there's an elevated risk for cardiovascular complications.",
      priority: "high",
      confidence: 87,
      category: "Risk Prediction",
      actionable: true,
      evidencePoints: [
        "HbA1c trending above target (7.2%)",
        "LDL cholesterol elevated (125 mg/dL)",
        "Mild hypertension present",
        "Family history of heart disease"
      ],
      recommendation: "Consider intensifying lipid management and optimizing blood pressure control"
    },
    {
      id: "2",
      type: "medication_optimization",
      title: "Metformin Dose Optimization",
      description: "Current glucose patterns suggest potential for better control with adjusted Metformin timing or dosage.",
      priority: "medium",
      confidence: 78,
      category: "Treatment Optimization",
      actionable: true,
      evidencePoints: [
        "Post-meal glucose spikes consistently >180 mg/dL",
        "Good tolerance to current dose",
        "No significant GI side effects reported"
      ],
      recommendation: "Consider splitting dose to 500mg with breakfast and dinner"
    },
    {
      id: "3",
      type: "lifestyle_recommendation",
      title: "Exercise Timing Optimization",
      description: "Glucose data suggests post-meal physical activity could significantly improve glucose control.",
      priority: "medium",
      confidence: 82,
      category: "Lifestyle",
      actionable: true,
      evidencePoints: [
        "Highest glucose readings occur 2-3 hours post-meal",
        "Patient reports sedentary lifestyle",
        "BMI indicates overweight status"
      ],
      recommendation: "Recommend 15-minute walks after main meals"
    },
    {
      id: "4",
      type: "treatment_adjustment",
      title: "Blood Pressure Monitoring Frequency",
      description: "Recent readings suggest more frequent monitoring may be beneficial for optimal hypertension management.",
      priority: "low",
      confidence: 74,
      category: "Monitoring",
      actionable: true,
      evidencePoints: [
        "BP readings showing mild variability",
        "Recent medication change",
        "Patient age and comorbidities"
      ],
      recommendation: "Increase home BP monitoring to daily for 2 weeks"
    },
    {
      id: "5",
      type: "monitoring_alert",
      title: "Glucose Pattern Analysis",
      description: "AI detected a pattern of dawn phenomenon that may benefit from targeted intervention.",
      priority: "medium",
      confidence: 89,
      category: "Pattern Recognition",
      actionable: true,
      evidencePoints: [
        "Fasting glucose consistently 20-30 mg/dL higher than bedtime",
        "Pattern consistent over past 2 weeks",
        "Normal overnight eating habits"
      ],
      recommendation: "Consider evening medication timing adjustment or CGM evaluation"
    }
  ];

  const riskScores: RiskScore[] = [
    {
      category: "Cardiovascular Disease",
      score: 75,
      risk_level: "moderate",
      factors: ["Diabetes", "Hypertension", "Elevated LDL", "Family History"]
    },
    {
      category: "Diabetic Complications",
      score: 68,
      risk_level: "moderate",
      factors: ["Suboptimal glucose control", "Duration of diabetes", "Age"]
    },
    {
      category: "Medication Adherence",
      score: 92,
      risk_level: "low",
      factors: ["Regular refills", "Good appointment attendance", "No missed doses reported"]
    }
  ];

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "risk_prediction":
        return <Shield className="h-5 w-5" />;
      case "medication_optimization":
        return <Pill className="h-5 w-5" />;
      case "lifestyle_recommendation":
        return <Activity className="h-5 w-5" />;
      case "treatment_adjustment":
        return <Target className="h-5 w-5" />;
      case "monitoring_alert":
        return <AlertTriangle className="h-5 w-5" />;
      default:
        return <Lightbulb className="h-5 w-5" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "#dc3545";
      case "medium":
        return "#ffc107";
      case "low":
        return "#A4C086";
      default:
        return "#A4C086";
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case "high":
        return "#dc3545";
      case "moderate":
        return "#ffc107";
      case "low":
        return "#A4C086";
      default:
        return "#A4C086";
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return "#A4C086";
    if (confidence >= 60) return "#ffc107";
    return "#dc3545";
  };

  return (
    <div className="space-y-6">
      {/* AI Overview */}
      <Card className="border-0 shadow-sm" style={{ backgroundColor: '#F9F9F9' }}>
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-6 w-6" style={{ color: '#4B7486' }} />
            <span>AI-Powered Patient Analysis</span>
            <Badge variant="secondary" style={{ backgroundColor: '#4B7486', color: 'white' }}>
              Updated 2 hours ago
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-semibold text-gray-900">{aiInsights.length}</div>
              <p className="text-sm text-gray-600">Active Insights</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-gray-900">
                {aiInsights.filter(i => i.actionable).length}
              </div>
              <p className="text-sm text-gray-600">Actionable Items</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-semibold text-gray-900">
                {Math.round(aiInsights.reduce((sum, i) => sum + i.confidence, 0) / aiInsights.length)}%
              </div>
              <p className="text-sm text-gray-600">Avg. Confidence</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Risk Assessment */}
      <Card className="border-0 shadow-sm">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5" style={{ color: '#dc3545' }} />
            <span>Risk Assessment</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {riskScores.map((risk, index) => (
              <div key={index} className="p-4 rounded-lg border">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-gray-900">{risk.category}</h4>
                  <Badge 
                    variant="outline"
                    style={{ 
                      backgroundColor: getRiskColor(risk.risk_level) + "20",
                      color: getRiskColor(risk.risk_level),
                      borderColor: getRiskColor(risk.risk_level)
                    }}
                  >
                    {risk.risk_level.toUpperCase()} RISK
                  </Badge>
                </div>
                <div className="mb-3">
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-1">
                    <span>Risk Score</span>
                    <span>{risk.score}/100</span>
                  </div>
                  <Progress 
                    value={risk.score} 
                    className="h-2"
                    style={{ 
                      backgroundColor: '#f0f0f0',
                    }}
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-700">Contributing Factors:</p>
                  <div className="flex flex-wrap gap-1">
                    {risk.factors.map((factor, factorIndex) => (
                      <Badge key={factorIndex} variant="secondary" className="text-xs">
                        {factor}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Insights */}
      <div className="space-y-4">
        {aiInsights.map((insight) => (
          <Card key={insight.id} className="border-0 shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div 
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: getPriorityColor(insight.priority) + "20" }}
                  >
                    <div style={{ color: getPriorityColor(insight.priority) }}>
                      {getInsightIcon(insight.type)}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-semibold text-gray-900">{insight.title}</h4>
                      <Badge 
                        variant="outline" 
                        className="text-xs"
                        style={{ 
                          backgroundColor: getPriorityColor(insight.priority) + "20",
                          color: getPriorityColor(insight.priority),
                          borderColor: getPriorityColor(insight.priority)
                        }}
                      >
                        {insight.priority.toUpperCase()}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">{insight.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-1 text-sm">
                    <span style={{ color: getConfidenceColor(insight.confidence) }}>
                      {insight.confidence}%
                    </span>
                    <span className="text-gray-500">confidence</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">{insight.description}</p>
              
              <div className="space-y-2">
                <h5 className="font-medium text-gray-900">Evidence Points:</h5>
                <ul className="space-y-1">
                  {insight.evidencePoints.map((point, index) => (
                    <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                      <CheckCircle className="h-3 w-3 mt-0.5 text-green-500 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {insight.recommendation && (
                <div className="p-3 rounded-lg" style={{ backgroundColor: '#A4C086' + "10" }}>
                  <div className="flex items-start space-x-2">
                    <Lightbulb className="h-4 w-4 mt-0.5 text-yellow-600 flex-shrink-0" />
                    <div>
                      <h5 className="font-medium text-gray-900 mb-1">AI Recommendation:</h5>
                      <p className="text-sm text-gray-700">{insight.recommendation}</p>
                    </div>
                  </div>
                </div>
              )}

              {insight.actionable && (
                <div className="flex space-x-2 pt-2">
                  <Button 
                    size="sm" 
                    style={{ backgroundColor: getPriorityColor(insight.priority) }}
                    className="text-white"
                  >
                    Take Action
                    <ArrowRight className="ml-2 h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="outline">
                    Schedule Follow-up
                  </Button>
                  <Button size="sm" variant="outline">
                    Add to Notes
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* AI Learning Note */}
      <Card className="border-0 shadow-sm border-l-4" style={{ borderLeftColor: '#4B7486' }}>
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Brain className="h-5 w-5 mt-0.5" style={{ color: '#4B7486' }} />
            <div>
              <h4 className="font-medium text-gray-900 mb-1">AI Learning & Improvement</h4>
              <p className="text-sm text-gray-600">
                These insights are continuously refined based on patient outcomes, latest medical research, 
                and treatment responses. The AI model learns from aggregated, anonymized patient data to 
                improve prediction accuracy and treatment recommendations.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}