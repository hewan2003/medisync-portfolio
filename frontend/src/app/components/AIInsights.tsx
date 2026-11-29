import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  Activity,
  Users,
  FileText,
  ArrowRight
} from "lucide-react";

interface InsightItem {
  id: string;
  type: "trend" | "alert" | "recommendation" | "metric";
  title: string;
  description: string;
  value?: string;
  change?: number;
  priority: "high" | "medium" | "low";
}

interface AIInsightsProps {
  insights?: InsightItem[];
}

export function AIInsights({ 
  insights = [
    {
      id: "1",
      type: "trend",
      title: "Patient Volume Increase",
      description: "15% increase in appointments this week compared to last week",
      change: 15,
      priority: "medium"
    },
    {
      id: "2",
      type: "alert",
      title: "High-Risk Patients",
      description: "3 patients require immediate follow-up based on recent vitals",
      value: "3 patients",
      priority: "high"
    },
    {
      id: "3",
      type: "recommendation",
      title: "Medication Review",
      description: "AI suggests reviewing prescriptions for 5 elderly patients",
      value: "5 cases",
      priority: "medium"
    },
    {
      id: "4",
      type: "metric",
      title: "Patient Satisfaction",
      description: "Average rating increased to 4.8/5 this month",
      value: "4.8/5",
      change: 5,
      priority: "low"
    }
  ]
}: AIInsightsProps) {
  const getInsightIcon = (type: string) => {
    switch (type) {
      case "trend":
        return <TrendingUp className="h-5 w-5" />;
      case "alert":
        return <AlertTriangle className="h-5 w-5" />;
      case "recommendation":
        return <FileText className="h-5 w-5" />;
      case "metric":
        return <Activity className="h-5 w-5" />;
      default:
        return <Brain className="h-5 w-5" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "#dc3545";
      case "medium":
        return "#4B7486";
      case "low":
        return "#A4C086";
      default:
        return "#A4C086";
    }
  };

  const getPriorityBadgeStyle = (priority: string) => {
    const color = getPriorityColor(priority);
    return {
      backgroundColor: color + "20",
      color: color,
      borderColor: color
    };
  };

  return (
    <Card className="border-0 shadow-sm">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center space-x-2">
          <Brain className="h-6 w-6" style={{ color: '#4B7486' }} />
          <span>AI Insights Summary</span>
          <Badge variant="outline" style={{ backgroundColor: '#A4C086', color: 'white', border: 'none' }}>
            {insights.filter(i => i.priority === 'high').length} urgent
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights.map((insight) => (
          <div 
            key={insight.id}
            className="flex items-start space-x-3 p-3 rounded-lg"
            style={{ backgroundColor: '#F9F9F9' }}
          >
            <div 
              className="flex-shrink-0 p-2 rounded-lg"
              style={{ backgroundColor: getPriorityColor(insight.priority) + "20" }}
            >
              <div style={{ color: getPriorityColor(insight.priority) }}>
                {getInsightIcon(insight.type)}
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-medium text-gray-900">{insight.title}</h4>
                    <Badge 
                      variant="outline" 
                      className="text-xs"
                      style={getPriorityBadgeStyle(insight.priority)}
                    >
                      {insight.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{insight.description}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    {insight.value && (
                      <span className="font-semibold" style={{ color: getPriorityColor(insight.priority) }}>
                        {insight.value}
                      </span>
                    )}
                    {insight.change && (
                      <div className="flex items-center space-x-1">
                        {insight.change > 0 ? (
                          <TrendingUp className="h-3 w-3 text-green-500" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-red-500" />
                        )}
                        <span className={`text-xs ${insight.change > 0 ? 'text-green-500' : 'text-red-500'}`}>
                          {Math.abs(insight.change)}%
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
        
        <div className="pt-2 border-t">
          <Button 
            variant="outline" 
            className="w-full"
            style={{ borderColor: '#4B7486', color: '#4B7486' }}
          >
            View All Insights
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}