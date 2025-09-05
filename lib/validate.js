export const validatePrompt = (prompt) => {
  if (!prompt || typeof prompt !== 'string') {
    return { isValid: false, error: 'Prompt is required' };
  }
  
  if (prompt.trim().length === 0) {
    return { isValid: false, error: 'Prompt cannot be empty' };
  }
  
  if (prompt.length > 500) {
    return { isValid: false, error: 'Prompt is too long (max 500 characters)' };
  }
  
  return { isValid: true };
};

export const validateImageCount = (count) => {
  const num = parseInt(count);
  if (isNaN(num) || num < 1 || num > 4) {
    return { isValid: false, error: 'Image count must be between 1 and 4' };
  }
  return { isValid: true };
};

export const validateSize = (size) => {
  const validSizes = ['512x512', '768x512', '512x768', '1024x1024'];
  if (!validSizes.includes(size)) {
    return { isValid: false, error: 'Invalid size option' };
  }
  return { isValid: true };
};
