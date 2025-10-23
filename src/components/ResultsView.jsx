import React from 'react';
import MatchVisualization from './MatchVisualization';

const ResultsView = ({ result }) => {
  if (!result) return null;

  return (
    <div className="results-container">
      <h2>Analysis Results</h2>
      
      <div className="score-card">
        <h3>Overall Match Score</h3>
        <div className="score-circle">
          {result.match_score}%
        </div>
      </div>
      
      <MatchVisualization result={result} />
      
      <div className="skills-section">
        <div className="matched-skills">
          <h4>Matched Skills ({result.matched_skills.length})</h4>
          <ul>
            {result.matched_skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
        
        <div className="missing-skills">
          <h4>Missing Skills ({result.missing_skills.length})</h4>
          <ul>
            {result.missing_skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ResultsView;