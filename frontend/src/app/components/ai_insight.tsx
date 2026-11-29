import {
    Brain, 
    TrendingUp,
    TrendingDown,
    AlertTriangle,
    Activity,
    FileText,
    ArrowRight
} from 'lucide-react';

interface InsightItem {
    id: string;
    type: 'trend' | 'alert' | 'recommendation' | 'metric';
    title: string;
    description: string;
    value?: string;
    change?: number;
    priority: 'high' | 'medium' | 'low';

}

interface AIInsightProps {
    insights?: InsightItem[];
}

const insights = [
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
    }]



    export default function AIInsights(){
        const getInsightIcon = (type: string) => {
          switch(type){
            case 'trend':
              return <TrendingUp className='h-5 w-5'/>;

            case 'alert':
              return <AlertTriangle className='h-5 w-5'/>
            
            case 'recommendation':
              return <FileText className='h-5 w-5'/>

            case 'metric':
              return <Activity className='h-5 w-5'/>
            
            default:
              return <Brain className='h-5 w-5'/>
          }
        };

        const getPriorityColor = (priority: string) => {
          switch(priority){
            case 'high':
            return "#dc3545"; // red
          case "medium":
            return "#4B7486"; // blue-gray
          case "low":
            return "#A4C086"; // greenish
          default:
            return "#A4C086";
          }
        };

        const getPriorityBadgeStyle = (priority: string) => {
          const color = getPriorityColor(priority);

          return{
            background: color + '20',
            color: color,
            borderColor: color,
            borderWidth: '1px',
            padding: '2px 6px',
            borderRadius: '6px',
            fontSize: '12px'
          }        };

 return (
    <div className="border border-gray-200 rounded-xl shadow-sm p-4 bg-white">
      <div className="pb-3">
        <div className="flex items-center space-x-2 text-lg font-semibold text-gray-800">
          <Brain className="h-6 w-6 text-[#4B7486]" />
          <span>AI Insights Summary</span>
          <span
            className="text-white text-xs px-2 py-0.5 rounded-full"
            style={{ backgroundColor: "#A4C086" }}
          >
            {insights.filter(i => i.priority === "high").length} urgent
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {insights.map(insight => (
          <div
            key={insight.id}
            className="flex items-start space-x-3 p-3 rounded-lg"
            style={{ backgroundColor: "#F9F9F9" }}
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
                    <span style={getPriorityBadgeStyle(insight.priority)}>
                      {insight.priority}
                    </span>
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
                        <span
                          className={`text-xs ${
                            insight.change > 0 ? "text-green-500" : "text-red-500"
                          }`}
                        >
                          {Math.abs(insight.change)}%
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600 p-1">
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        <div className="pt-2 border-t">
          <button
            className="w-full flex items-center justify-center border px-4 py-2 rounded-md text-sm font-medium"
            style={{ borderColor: "#4B7486", color: "#4B7486" }}
          >
            View All Insights
            <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
    }