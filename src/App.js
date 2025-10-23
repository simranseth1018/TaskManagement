import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import ResultsView from './components/ResultsView';
import './styles.css';

function App() {
  const [analysisResult, setAnalysisResult] = useState(null);

  return (
    <div className="app-container">
      <header>
        <h1>Automated Resume Screener</h1>
      </header>
      
      <main>
        <FileUpload onAnalysisComplete={setAnalysisResult} />
        {analysisResult && <ResultsView result={analysisResult} />}
      </main>
    </div>
  );
}

export default App;  // Make sure App is exported