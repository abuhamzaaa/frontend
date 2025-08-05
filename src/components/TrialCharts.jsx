import { useEffect, useState } from "react";
import TrialsByCountry from "../Charts/TrialsByCountry";
import TrialsByDisease from "../Charts/TrialsByDisease";
import GrowthTrends from "../Charts/GrowthTrends";
import "../styles/App.css";

function TrialCharts({ filters, trials, setTrials }) {
  const [nextPageUrl, setNextPageUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  // Build query string from filters
  const buildQueryString = (filtersObj, page = 1) => {
    const params = new URLSearchParams();
    Object.entries(filtersObj).forEach(([key, val]) => {
      if (val) params.append(key, val);
    });
    params.append("page", page);
    return params.toString();
  };

  const fetchTrials = async (url, isLoadMore = false) => {
    setLoading(true);
    try {
      const res = await fetch(url);
      const data = await res.json();

      setTrials((prev) =>
        isLoadMore ? [...prev, ...data.results] : data.results
      );
      setNextPageUrl(data.next);
    } catch (err) {
      console.error("Error fetching paginated trials:", err);
    } finally {
      setLoading(false);
    }
  };

  // Initial & filtered fetch
  useEffect(() => {
    const url = `http://127.0.0.1:8000/api/trials/?${buildQueryString(
      filters,
      1
    )}`;
    fetchTrials(url, false);
  }, [filters]);

  const handleLoadMore = () => {
    if (nextPageUrl) {
      fetchTrials(nextPageUrl, true);
    }
  };

  if (!trials || trials.length === 0) {
    return (
      <div className="charts-box">
        <p style={{ color: "white", textAlign: "center", padding: "2rem" }}>
          No data to display. Please select filters.
        </p>
      </div>
    );
  }

  // Aggregated chart data
  const countryData = Object.values(
    trials.reduce((acc, trial) => {
      acc[trial.country] = acc[trial.country]
        ? { country: trial.country, trials: acc[trial.country].trials + 1 }
        : { country: trial.country, trials: 1 };
      return acc;
    }, {})
  );

  const diseaseData = Object.values(
    trials.reduce((acc, trial) => {
      acc[trial.disease] = acc[trial.disease]
        ? { disease: trial.disease, trials: acc[trial.disease].trials + 1 }
        : { disease: trial.disease, trials: 1 };
      return acc;
    }, {})
  );

  const growthData = Object.values(
    trials.reduce((acc, trial) => {
      const year = new Date(trial.start_date).getFullYear();
      acc[year] = acc[year]
        ? { year: year, trials: acc[year].trials + 1 }
        : { year: year, trials: 1 };
      return acc;
    }, {})
  );

  return (
    <>
      <div className="charts-box">
        <TrialsByCountry data={countryData} />
        <TrialsByDisease data={diseaseData} />
        <GrowthTrends data={growthData} />
      </div>

      {nextPageUrl && (
        <div className="btn-box">
          <button
            onClick={handleLoadMore}
            className="generate-summary-btn"
            disabled={loading}
          >
            {loading ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </>
  );
}

export default TrialCharts;
