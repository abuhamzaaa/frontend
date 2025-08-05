import "../styles/App.css";

function SummaryBox({ summary }) {
  if (!summary) return null; // Hide if no summary is passed

  return (
    <div className="summary-box">
      <h3>🧠 AI Summary / Insight</h3>
      <p>{summary}</p>
    </div>
  );
}

export default SummaryBox;
