import { useEffect, useState } from "react";
import "../styles/App.css";

function FilterBar({ filters, setFilters, setTrials }) {
  const [options, setOptions] = useState({
    countries: [],
    diseases: [],
    phases: [],
    years: [],
  });

  const [summary, setSummary] = useState("");

  // 🔹 Fetch dropdown options once on mount
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const res = await fetch(
          "http://127.0.0.1:8000/api/api/filter-options/"
        );
        const data = await res.json();
        setOptions(data);
      } catch (error) {
        console.error("Error fetching filter options:", error);
      }
    };

    fetchOptions();
  }, []);

  // 🔹 Fetch filtered data when filters change
  useEffect(() => {
    const fetchFilteredData = async () => {
      const query = Object.entries(filters)
        .filter(([_, value]) => value)
        .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
        .join("&");

      try {
        const res = await fetch(`http://127.0.0.1:8000/api/trials?${query}`);
        const data = await res.json();
        setTrials(data.results); // ✅ update parent
      } catch (error) {
        console.error("Error fetching filtered data:", error);
      }
    };

    fetchFilteredData();
  }, [filters, setTrials]);

  const getSummary = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/summary/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: `Show me a summary of clinical trials in ${
            filters.country || "any country"
          } for ${filters.year || "any year"} ${
            filters.phase || "any phase"
          } on ${filters.disease || "any disease"}`,
        }),
      });
      ``;

      const data = await res.json();
      setSummary(data.summary);
    } catch (error) {
      console.error("Error fetching summary:", error);
    }
  };

  const clearFilters = () => {
    setFilters({
      country: "",
      disease: "",
      phase: "",
      year: "",
      title: "",
      sponsor: "",
    });
    setSummary("");
  };

  const renderDropdown = (label, name, values) => (
    <div className="filter-group" key={name}>
      <label>{label}</label>
      <select
        value={filters[name]}
        onChange={(e) => setFilters({ ...filters, [name]: e.target.value })}
      >
        <option value="">{`--Select ${label}--`}</option>
        {Array.isArray(values) &&
          values.map((val, idx) => (
            <option key={idx} value={val}>
              {val.charAt(0).toUpperCase() + val.slice(1)}
            </option>
          ))}
      </select>
    </div>
  );

  const handleExportCSV = async () => {
    const query = Object.entries(filters)
      .filter(([_, val]) => val)
      .map(([key, val]) => `${key}=${encodeURIComponent(val)}`)
      .join("&");

    const url = `http://127.0.0.1:8000/api/trials/export/?${query}`;

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Export failed");

      const blob = await response.blob();
      const urlBlob = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = urlBlob;
      link.download = "clinical_trials.csv";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("CSV Export Error:", error);
      alert("Failed to export CSV.");
    }
  };
  return (
    <div className="filter-container">
      <h2 className="filter-title">🔍 Filter Clinical Trials</h2>

      <div className="filters-grid">
        {renderDropdown("Country", "country", options.countries)}
        {renderDropdown("Disease", "disease", options.diseases)}
        {renderDropdown("Phase", "phase", options.phases)}
        {renderDropdown("Year", "year", options.years)}
      </div>

      <div className="text-inputs">
        <input
          className="text-filter"
          type="text"
          placeholder="Search by Title"
          value={filters.title}
          onChange={(e) => setFilters({ ...filters, title: e.target.value })}
        />
        <input
          className="text-filter"
          type="text"
          placeholder="Search by Sponsor"
          value={filters.sponsor}
          onChange={(e) => setFilters({ ...filters, sponsor: e.target.value })}
        />
      </div>

      <div className="btn-box">
        <button onClick={getSummary} className="generate-summary-btn">
          Generate AI Summary
        </button>
        <button onClick={clearFilters} className="clear-btn">
          Reset Filters
        </button>
        <button onClick={handleExportCSV} className="generate-summary-btn">
          Export as CSV
        </button>
      </div>

      {summary && (
        <div className="summary-box">
          <h3>AI Summary</h3>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}

export default FilterBar;
