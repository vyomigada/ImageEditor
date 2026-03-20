import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function AnalyticsDashboard({ analytics }) {
  // Prepare tool usage data for BarChart
  const toolData = [
    { name: "Crop", usage: analytics.toolUsage.crop || 0 },
    { name: "Rotate", usage: analytics.toolUsage.rotate || 0 },
    { name: "Flip", usage: analytics.toolUsage.flip || 0 },
    { name: "Brightness", usage: analytics.toolUsage.brightness || 0 },
    { name: "Contrast", usage: analytics.toolUsage.contrast || 0 },
    { name: "Saturation", usage: analytics.toolUsage.saturation || 0 },
    { name: "Filter", usage: analytics.toolUsage.filter || 0 },
    { name: "Draw", usage: analytics.toolUsage.draw || 0 },
    { name: "Text", usage: analytics.toolUsage.text || 0 },
  ];

  // Prepare time spent data for PieChart
  const timeData = [
    { name: "Crop", value: analytics.timeSpent.crop || 0 },
    { name: "Rotate", value: analytics.timeSpent.rotate || 0 },
    { name: "Flip", value: analytics.timeSpent.flip || 0 },
    { name: "Brightness", value: analytics.timeSpent.brightness || 0 },
    { name: "Contrast", value: analytics.timeSpent.contrast || 0 },
    { name: "Saturation", value: analytics.timeSpent.saturation || 0 },
    { name: "Filter", value: analytics.timeSpent.filter || 0 },
    { name: "Draw", value: analytics.timeSpent.draw || 0 },
    { name: "Text", value: analytics.timeSpent.text || 0 },
  ].filter((item) => item.value > 0);

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#8884D8",
    "#82CA9D",
    "#FFC658",
    "#FF6B6B",
    "#4ECDC4",
  ];

  // Get most used tool
  const mostUsedTool =
    Object.entries(analytics.toolUsage).reduce((a, b) =>
      a[1] > b[1] ? a : b,
    )[0] || "None";

  const totalUsage = Object.values(analytics.toolUsage).reduce(
    (a, b) => a + b,
    0,
  );

  const getTotalTimeSpent = () => {
    const totalSeconds = Object.values(analytics.timeSpent).reduce(
      (a, b) => a + b,
      0,
    );
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}m ${seconds}s`;
  };

  return (
    <div className="analytics-dashboard">
      <h2>📊 Analytics Dashboard</h2>

      <div className="analytics-stats">
        <div className="stat-card">
          <h3>Total Edits</h3>
          <p className="stat-value">{analytics.totalEdits}</p>
        </div>

        <div className="stat-card">
          <h3>Most Used Tool</h3>
          <p className="stat-value">{mostUsedTool}</p>
        </div>

        <div className="stat-card">
          <h3>Total Tool Usage</h3>
          <p className="stat-value">{totalUsage}</p>
        </div>

        <div className="stat-card">
          <h3>Total Time Spent</h3>
          <p className="stat-value">{getTotalTimeSpent()}</p>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-wrapper">
          <h3>Tool Usage Count</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={toolData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="usage" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {timeData.length > 0 && (
          <div className="chart-wrapper">
            <h3>Time Spent Per Tool</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={timeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}s`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {timeData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="detailed-analytics">
        <h3>Detailed Tool Usage</h3>
        <table className="analytics-table">
          <thead>
            <tr>
              <th>Tool</th>
              <th>Usage Count</th>
              <th>Time Spent (seconds)</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(analytics.toolUsage).map(([tool, count]) => (
              <tr key={tool}>
                <td>{tool.charAt(0).toUpperCase() + tool.slice(1)}</td>
                <td>{count}</td>
                <td>{analytics.timeSpent[tool] || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
