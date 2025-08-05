import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import "../styles/App.css";

function TrialsByCountry({ data }) {
  const sortedData = [...data].sort((a, b) => b.trials - a.trials);
  if (!data || data.length === 0) {
    return <div className="chart-card">No data to display</div>;
  }
  return (
    <div className="chart-card">
      <h3 className="chart-title">Trials by Country</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={sortedData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="country" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="trials" fill="#0d6efd">
            <LabelList dataKey="trials" position="top" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TrialsByCountry;
