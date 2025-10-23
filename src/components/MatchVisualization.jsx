import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const MatchVisualization = ({ result }) => {
  const data = {
    labels: ['Skills Match', 'Keyword Density', 'Missing'],
    datasets: [
      {
        data: [
          result.score_breakdown.skills_match * 100,
          result.score_breakdown.keyword_density * 100,
          100 - result.match_score
        ],
        backgroundColor: [
          '#4CAF50',
          '#2196F3',
          '#F44336'
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="visualization">
      <Pie data={data} />
    </div>
  );
};

export default MatchVisualization;