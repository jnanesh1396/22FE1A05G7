import React, { useState } from 'react';
import { generateShortcode, validateUrl } from '../utils/helpers';
import { createLogger } from '../utils/logger';

const logger = createLogger();

const URLShortener = ({ onUrlCreated }) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [customShortcode, setCustomShortcode] = useState('');
  const [validity, setValidity] = useState(30);
  const [shortenedUrl, setShortenedUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    // Validate URL
    if (!validateUrl(originalUrl)) {
      setError('Please enter a valid URL');
      logger.log('URL validation failed', { originalUrl });
      return;
    }
    
    logger.log('URL shortening initiated', { originalUrl, customShortcode, validity });
    
    let shortcode = customShortcode;
    
    // If no custom shortcode provided, generate one
    if (!shortcode) {
      shortcode = generateShortcode();
      logger.log('Generated shortcode', { shortcode });
    } else {
      // Check if custom shortcode is already in use
      const existingUrls = JSON.parse(localStorage.getItem('shortenedUrls') || '[]');
      if (existingUrls.some(url => url.shortcode === shortcode)) {
        setError('This custom shortcode is already in use. Please choose another one.');
        logger.log('Shortcode collision detected', { shortcode });
        return;
      }
    }
    
    // Calculate expiration time
    const createdAt = new Date();
    const expiresAt = new Date(createdAt.getTime() + validity * 60000);
    
    // Create URL object
    const newUrl = {
      originalUrl,
      shortcode,
      createdAt,
      expiresAt,
      clicks: 0,
      clickData: []
    };
    
    // Set the shortened URL for display
    const baseUrl = window.location.origin;
    setShortenedUrl(`${baseUrl}/${shortcode}`);
    
    // Call parent callback
    onUrlCreated(newUrl);
    
    logger.log('URL shortened successfully', { newUrl, shortenedUrl: `${baseUrl}/${shortcode}` });
    
    // Reset form
    setOriginalUrl('');
    setCustomShortcode('');
    setValidity(30);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shortenedUrl).then(() => {
      alert('URL copied to clipboard!');
      logger.log('URL copied to clipboard', { shortenedUrl });
    }).catch(err => {
      console.error('Failed to copy: ', err);
      logger.log('Failed to copy URL to clipboard', { error: err.message });
    });
  };

  return (
    <div className="url-shortener">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="originalUrl">Long URL</label>
          <input
            type="url"
            id="originalUrl"
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
            placeholder="https://example.com/very-long-url"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="customShortcode">Custom Shortcode (optional)</label>
          <input
            type="text"
            id="customShortcode"
            value={customShortcode}
            onChange={(e) => setCustomShortcode(e.target.value)}
            placeholder="my-custom-link"
            pattern="[A-Za-z0-9_-]+"
            title="Only alphanumeric characters, hyphens, and underscores are allowed"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="validity">Validity Period (minutes)</label>
          <input
            type="number"
            id="validity"
            value={validity}
            onChange={(e) => setValidity(parseInt(e.target.value))}
            min="1"
            required
          />
        </div>
        
        {error && <div className="error">{error}</div>}
        
        <button type="submit">Shorten URL</button>
      </form>
      
      {shortenedUrl && (
        <div className="result-container">
          <div className="short-url">{shortenedUrl}</div>
          <button className="copy-btn" onClick={copyToClipboard}>Copy</button>
        </div>
      )}
    </div>
  );
};

export default URLShortener;