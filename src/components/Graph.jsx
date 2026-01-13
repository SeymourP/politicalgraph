import Plot from "react-plotly.js";
import economicData from "../data/economicData.json";
import partyStints from "../data/partyStints.json";
import legislation from "../data/legislation.json";

export default function Graph({
  enabledDatasets,
  enabledParties,
  dateRange
}) {
  const startYear = dateRange[0];
  const endYear = dateRange[1];

  const filteredIndexes = economicData.dates
    .map((date, i) => ({ date, i }))
    .filter(d => {
      const year = new Date(d.date).getFullYear();
      return year >= startYear && year <= endYear;
    });

  const x = filteredIndexes.map(d => d.date);

  const traces = Object.entries(economicData.datasets)
    .filter(([key]) => enabledDatasets[key])
    .map(([key, ds]) => ({
      x,
      y: filteredIndexes.map(d => ds.values[d.i]),
      name: ds.label,
      type: "scatter",
      yaxis: ds.axis === "left" ? "y" : "y2",
      line: { color: ds.color }
    }));

  const shapes = partyStints
    .filter(stint => enabledParties[stint.party])
    .map(stint => ({
      type: "rect",
      xref: "x",
      yref: "paper",
      x0: stint.start,
      x1: stint.end,
      y0: 0,
      y1: 1,
      fillcolor: stint.color,
      line: { width: 0 }
    }));

  const annotations = legislation.map(law => ({
    x: law.date,
    y: 1,
    yref: "paper",
    text: law.name,
    showarrow: false,
    yanchor: "bottom"
  }));

  return (
    <Plot
      data={traces}
      layout={{
        title: "Economic Indicators vs Political Control",
        xaxis: { title: "Year" },
        yaxis: { title: "Left Axis" },
        yaxis2: {
          overlaying: "y",
          side: "right",
          title: "Right Axis"
        },
        shapes,
        annotations,
        legend: { orientation: "h" },
        template: "plotly_white",
        margin: { t: 50 }
      }}
      useResizeHandler
      style={{ width: "100%", height: "70vh" }}
    />
  );
}
