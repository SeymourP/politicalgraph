export default function Controls({
  datasets,
  enabledDatasets,
  setEnabledDatasets,
  parties,
  enabledParties,
  setEnabledParties,
  dateRange,
  setDateRange,
  minYear,
  maxYear
}) {
  const toggleDataset = key => {
    setEnabledDatasets(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const toggleParty = party => {
    setEnabledParties(prev => ({
      ...prev,
      [party]: !prev[party]
    }));
  };

  return (
    <div className="controls">
      <h3>Filters</h3>

      <div className="section">
        <strong>Datasets</strong>
        {Object.entries(datasets).map(([key, ds]) => (
          <label key={key}>
            <input
              type="checkbox"
              checked={enabledDatasets[key]}
              onChange={() => toggleDataset(key)}
            />
            {ds.label}
          </label>
        ))}
      </div>

      <div className="section">
        <strong>Political Parties</strong>
        {parties.map(party => (
          <label key={party}>
            <input
              type="checkbox"
              checked={enabledParties[party]}
              onChange={() => toggleParty(party)}
            />
            {party}
          </label>
        ))}
      </div>

      <div className="section">
        <strong>Date Range</strong>
        <div>
          <input
            type="range"
            min={minYear}
            max={maxYear}
            value={dateRange[0]}
            onChange={e =>
              setDateRange([Number(e.target.value), dateRange[1]])
            }
          />
          <input
            type="range"
            min={minYear}
            max={maxYear}
            value={dateRange[1]}
            onChange={e =>
              setDateRange([dateRange[0], Number(e.target.value)])
            }
          />
        </div>
        <div>
          {dateRange[0]} – {dateRange[1]}
        </div>
      </div>
    </div>
  );
}
