// Logging Middleware (as created in Pre-Test Setup)
export const createLogger = () => {
  return {
    log: (message, data = null) => {
      const timestamp = new Date().toISOString();
      const logEntry = {
        timestamp,
        message,
        data
      };
      
      // Store logs in localStorage
      const existingLogs = JSON.parse(localStorage.getItem('urlShortenerLogs') || '[]');
      existingLogs.push(logEntry);
      localStorage.setItem('urlShortenerLogs', JSON.stringify(existingLogs));
      
      // In a real application, this would be sent to a logging service
      console.log(`[${timestamp}] ${message}`, data ? data : '');
    },
    getLogs: () => {
      return JSON.parse(localStorage.getItem('urlShortenerLogs') || '[]');
    },
    clearLogs: () => {
      localStorage.removeItem('urlShortenerLogs');
    }
  };
};