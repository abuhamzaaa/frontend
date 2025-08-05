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
function TrialsByDisease({ data }) {
  return (
    <div className="chart-card">
      <h3 className="chart-title">Trials by Disease Area</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="disease" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="trials" fill="#10b981">
            <LabelList dataKey="trials" position="top" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TrialsByDisease;
