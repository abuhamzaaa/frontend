import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import "../styles/App.css";

function GrowthTrends({ data }) {
  return (
    <div className="chart-card">
      <h3 className="chart-title">Growth Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="trials"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={{ r: 4 }}
          >
            <LabelList dataKey="trials" position="top" />
          </Line>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default GrowthTrends;
