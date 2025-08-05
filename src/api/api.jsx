// src/api/api.js

export const fetchTrials = async (filters) => {
  const query = Object.entries(filters)
    .filter(([_, value]) => value)
    .map(([key, value]) => `${key}=${value}`)
    .join("&");

  const res = await fetch(`http://127.0.0.1:8000/api/trials?${query}`);
  return await res.json();
};

export const fetchSummary = async (query) => {
  const res = await fetch("http://127.0.0.1:8000/api/summary/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query }),
  });
  return await res.json();
};
