import React, { useState, useEffect } from 'react';
import { URLShortener, AnalyticsDashboard, URLList } from './components';
import { createLogger } from './utils/logger';
import './App.css';

// Create logger instance
const logger = createLogger();

function App() {
  const [urls, setUrls] = useState([]);
  const [activeTab, setActiveTab] = useState('shorten');

  // Load URLs from localStorage on component mount
  useEffect(() => {
    const savedUrls = JSON.parse(localStorage.getItem('shortenedUrls') || '[]');
    setUrls(savedUrls);
    logger.log('Application initialized', { savedUrlCount: savedUrls.length });
  }, []);

  // Update localStorage whenever URLs change
  useEffect(() => {
    localStorage.setItem('shortenedUrls', JSON.stringify(urls));
  }, [urls]);

  // Function to add a new URL to the list
  const addUrl = (newUrl) => {
    const updatedUrls = [...urls, newUrl];
    setUrls(updatedUrls);
    logger.log('URL added to list', { newUrl, totalUrls: updatedUrls.length });
  };

  // Function to delete a URL
  const deleteUrl = (shortcode) => {
    const updatedUrls = urls.filter(url => url.shortcode !== shortcode);
    setUrls(updatedUrls);
    logger.log('URL deleted', { shortcode });
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>URL Shortener</h1>
        <p>Shorten your URLs and track their performance</p>
      </header>
      
      <div className="container">
        <div className="tabs">
          <button 
            className={activeTab === 'shorten' ? 'active' : ''}
            onClick={() => setActiveTab('shorten')}
          >
            Shorten URL
          </button>
          <button 
            className={activeTab === 'analytics' ? 'active' : ''}
            onClick={() => setActiveTab('analytics')}
          >
            Analytics
          </button>
          <button 
            className={activeTab === 'list' ? 'active' : ''}
            onClick={() => setActiveTab('list')}
          >
            URL List
          </button>
        </div>
        
        <div className="tab-content">
          {activeTab === 'shorten' && (
            <URLShortener onUrlCreated={addUrl} />
          )}
          
          {activeTab === 'analytics' && (
            <AnalyticsDashboard urls={urls} />
          )}
          
          {activeTab === 'list' && (
            <URLList urls={urls} onDelete={deleteUrl} />
          )}
        </div>
      </div>
      
      <footer>
        <p>URL Shortener App &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;