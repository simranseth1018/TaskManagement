import React, { useState } from 'react';
import axios from 'axios';

const FileUpload = ({ onAnalysisComplete }) => {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = (e) => {
    setResumeFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resumeFile || !jobDescription) return;

    setIsLoading(true);
    
    try {
      // Step 1: Parse resume
      const formData = new FormData();
      formData.append('file', resumeFile);
      
      const parseResponse = await axios.post(
        'http://localhost:8000/parse-resume', 
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );
      
      // Step 2: Match with job description
      const matchResponse = await axios.post(
        'http://localhost:8000/match-job',
        {
          resume_text: parseResponse.data.raw_text,
          job_description: jobDescription
        }
      );
      
      onAnalysisComplete(matchResponse.data);
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred during analysis');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="file-upload-container">
      <h2>Upload Resume and Job Description</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Resume (PDF/DOCX):</label>
          <input 
            type="file" 
            accept=".pdf,.docx" 
            onChange={handleFileChange} 
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Job Description:</label>
          <textarea 
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            required
          />
        </div>
        
        <button type="submit" disabled={isLoading}>
          {isLoading ? 'Analyzing...' : 'Analyze Resume'}
        </button>
      </form>
    </div>
  );
};

export default FileUpload;