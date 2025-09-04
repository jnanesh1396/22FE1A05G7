import React from 'react';
import { createLogger } from '../utils/logger';

const logger = createLogger();

const URLList = ({ urls, onDelete }) => {
  const handleDelete = (shortcode) => {
    if (window.confirm('Are you sure you want to delete this URL?')) {
      onDelete(shortcode);
    }
  };

  logger.log('URL list viewed', { urlCount: urls.length });

  return (
    <div className="url-list">
      <h2>All Shortened URLs</h2>
      
      {urls.length > 0 ? (
        <table>
          <thead>
            <tr>
              <th>Short URL</th>
              <th>Original URL</th>
              <th>Clicks</th>
              <th>Created</th>
              <th>Expires</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {urls.map(url => (
              <tr key={url.shortcode}>
                <td>{window.location.origin}/{url.shortcode}</td>
                <td className="original-url">{url.originalUrl}</td>
                <td>{url.clicks}</td>
                <td>{new Date(url.createdAt).toLocaleString()}</td>
                <td>{new Date(url.expiresAt).toLocaleString()}</td>
                <td>
                  {new Date(url.expiresAt) > new Date() ? (
                    <span className="status-active">Active</span>
                  ) : (
                    <span className="status-expired">Expired</span>
                  )}
                </td>
                <td>
                  <button 
                    className="delete-btn"
                    onClick={() => handleDelete(url.shortcode)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No URLs have been shortened yet.</p>
      )}
    </div>
  );
};

export default URLList;