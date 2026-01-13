import { useState } from "react";
import Graph from "./components/Graph";
import Controls from "./components/Controls";
import economicData from "./data/economicData.json";
import partyStints from "./data/partyStints.json";

function App() {
  const datasetKeys = Object.keys(economicData.datasets);
  const partyNames = [...new Set(partyStints.map(p => p.party))];

  const years = economicData.dates.map(d =>
    new Date(d).getFullYear()
  );

  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);

  const [enabledDatasets, setEnabledDatasets] = useState(
    Object.fromEntries(datasetKeys.map(k => [k, true]))
  );

  const [enabledParties, setEnabledParties] = useState(
    Object.fromEntries(partyNames.map(p => [p, true]))
  );

  const [dateRange, setDateRange] = useState([minYear, maxYear]);
  const [showControls, setShowControls] = useState(true);

  return (
    <div className="app">
      <header>
        <h1>Political Economic Graph</h1>
        <button onClick={() => setShowControls(!showControls)}>
          Filters
        </button>
      </header>

      {showControls && (
        <Controls
          datasets={economicData.datasets}
          enabledDatasets={enabledDatasets}
          setEnabledDatasets={setEnabledDatasets}
          parties={partyNames}
          enabledParties={enabledParties}
          setEnabledParties={setEnabledParties}
          dateRange={dateRange}
          setDateRange={setDateRange}
          minYear={minYear}
          maxYear={maxYear}
        />
      )}

      <Graph
        enabledDatasets={enabledDatasets}
        enabledParties={enabledParties}
        dateRange={dateRange}
      />
    </div>
  );
}

export default App;
