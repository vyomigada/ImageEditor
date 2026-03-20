import AnalyticsDashboard from "./AnalyticsDashboard";
import "./AnalyticsPage.css";

export default function AnalyticsPage({ analytics }) {
  return (
    <div className="analytics-page">
      <div className="analytics-container">
        <AnalyticsDashboard analytics={analytics} />
      </div>
    </div>
  );
}
