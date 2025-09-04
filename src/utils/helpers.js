// Function to generate a unique shortcode
export const generateShortcode = () => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  
  // Check if this shortcode already exists
  const existingUrls = JSON.parse(localStorage.getItem('shortenedUrls') || '[]');
  if (existingUrls.some(url => url.shortcode === result)) {
    return generateShortcode(); // Recursively generate a new one if duplicate
  }
  
  return result;
};

// Function to validate URL format
export const validateUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch (e) {
    return false;
  }
};