import { useState } from "react";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import TrialCharts from "./components/TrialCharts";
import SummaryBox from "./components/SummaryBox";
import "./styles/App.css";

function App() {
  const [filters, setFilters] = useState({});
  const [trials, setTrials] = useState([]);

  return (
    <header>
      <Header />
      <FilterBar
        filters={filters}
        setFilters={setFilters}
        setTrials={setTrials}
      />

      <TrialCharts filters={filters} trials={trials} setTrials={setTrials} />
      <SummaryBox />
    </header>
  );
}

export default App;
