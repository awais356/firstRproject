import React, { useState } from 'react';
import { FiUpload, FiFile } from 'react-icons/fi';
import { importClients, importVolunteers } from '../services/api';
import './Import.css';

const Import = () => {
  const [importType, setImportType] = useState('clients');
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [results, setResults] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResults(null);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert('Please select a file');
      return;
    }

    setUploading(true);
    try {
      const importFunction = importType === 'clients' ? importClients : importVolunteers;
      const response = await importFunction(file);
      setResults(response.data);
      setFile(null);
      // Reset file input
      document.getElementById('file-input').value = '';
    } catch (error) {
      console.error('Import error:', error);
      alert('Import failed: ' + (error.response?.data?.error || error.message));
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="import-page">
      <h2>Import Data from Excel</h2>
      
      <div className="import-container">
        <div className="import-card">
          <h3>Select Import Type</h3>
          <div className="import-type-selector">
            <button
              className={`type-btn ${importType === 'clients' ? 'active' : ''}`}
              onClick={() => setImportType('clients')}
            >
              Import Clients
            </button>
            <button
              className={`type-btn ${importType === 'volunteers' ? 'active' : ''}`}
              onClick={() => setImportType('volunteers')}
            >
              Import Volunteers
            </button>
          </div>

          <div className="file-upload-area">
            <input
              type="file"
              id="file-input"
              accept=".xlsx,.xls"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
            <label htmlFor="file-input" className="file-upload-label">
              <FiUpload className="upload-icon" />
              <div>
                {file ? (
                  <>
                    <FiFile />
                    <span>{file.name}</span>
                  </>
                ) : (
                  <>
                    <span>Click to select Excel file</span>
                    <small>Supports .xlsx and .xls formats</small>
                  </>
                )}
              </div>
            </label>
          </div>

          <button
            className="btn-primary upload-btn"
            onClick={handleUpload}
            disabled={!file || uploading}
          >
            {uploading ? 'Uploading...' : 'Upload and Import'}
          </button>

          {results && (
            <div className="import-results">
              <h4>Import Results</h4>
              <div className="results-stats">
                <div className="result-item success">
                  <strong>{results.results.success}</strong>
                  <span>Successfully imported</span>
                </div>
                <div className="result-item failed">
                  <strong>{results.results.failed}</strong>
                  <span>Failed</span>
                </div>
              </div>
              {results.results.errors.length > 0 && (
                <div className="errors-list">
                  <h5>Errors:</h5>
                  <ul>
                    {results.results.errors.slice(0, 10).map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                    {results.results.errors.length > 10 && (
                      <li>... and {results.results.errors.length - 10} more errors</li>
                    )}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="import-info">
            <h4>Excel Format Requirements</h4>
            <p>
              Your Excel file should include columns for: First Name, Last Name, Email, Phone, 
              and other relevant fields. See the README for detailed column mapping.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Import;

