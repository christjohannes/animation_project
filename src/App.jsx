import { useState } from 'react';
import { linear, curve, badRepartition, outlier } from './data';
import { ScatterPlot } from './ScatterPlot.jsx';

export default function App() {
  const [data, setData] = useState(linear);

  return (
    <>
      <h2>Animated R² Scatterplot.</h2>
      <div className="view-buttons">
        <button className={data === linear ? 'active' : ''} onClick={() => setData(linear)}>
          Linear
        </button>
        <button className={data === curve ? 'active' : ''} onClick={() => setData(curve)}>
          Curve
        </button>
        <button className={data === badRepartition ? 'active' : ''} onClick={() => setData(badRepartition)}>
          Bad Repartition
        </button>
        <button className={data === outlier ? 'active' : ''} onClick={() => setData(outlier)}>
          Outlier
        </button>
      </div>
      <ScatterPlot data={data} />
    </>
  );
}
