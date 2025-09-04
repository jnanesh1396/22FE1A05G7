import React from 'react';
import { createLogger } from '../utils/logger';

const logger = createLogger();

const AnalyticsDashboard = ({ urls }) => {
  // Calculate analytics data
  const totalUrls = urls.length;
  const activeUrls = urls.filter(url => new Date(url.expiresAt) > new Date()).length;
  const totalClicks = urls.reduce((sum, url) => sum + url.clicks, 0);
  const mostClicked = urls.length > 0 
    ? urls.reduce((max, url) => url.clicks > max.clicks ? url : max, urls[0])
    : null;

  logger.log('Analytics dashboard viewed', { totalUrls, activeUrls, totalClicks });

  return (
    <div className="analytics-dashboard">
      <h2>Analytics Dashboard</h2>
      
      <div className="analytics-grid">
        <div className="stat-card">
          <div className="stat-value">{totalUrls}</div>
          <div className="stat-label">Total URLs</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{activeUrls}</div>
          <div className="stat-label">Active URLs</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{totalClicks}</div>
          <div className="stat-label">Total Clicks</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">
            {mostClicked ? mostClicked.clicks : 0}
          </div>
          <div className="stat-label">Most Clicked URL</div>
        </div>
      </div>
      
      <h3>Recent Activity</h3>
      
      {urls.length > 0 ? (
        <div className="activity-list">
          {urls.slice(0, 5).map(url => (
            <div key={url.shortcode} className="activity-item">
              <div className="activity-url">
                {window.location.origin}/{url.shortcode}
              </div>
              <div className="activity-stats">
                <span>Clicks: {url.clicks}</span>
                <span>Expires: {new Date(url.expiresAt).toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p>No URLs have been shortened yet.</p>
      )}
    </div>
  );
};

export default AnalyticsDashboard;