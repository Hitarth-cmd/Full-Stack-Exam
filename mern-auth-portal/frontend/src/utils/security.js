// Input validation utilities
export const validators = {
  email: (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },

  password: (password) => {
    // At least 6 characters, 1 uppercase, 1 lowercase, 1 number
    const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{6,}$/;
    return re.test(password);
  },

  phoneNumber: (phone) => {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone);
  },

  zipCode: (zip) => {
    const re = /^\d{5,6}$/;
    return re.test(zip);
  },

  name: (name) => {
    const re = /^[a-zA-Z\s]{2,50}$/;
    return re.test(name);
  },

  address: (address) => {
    return address && address.trim().length >= 5;
  }
};

// Sanitize user input
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+=/gi, ''); // Remove event handlers
};

// Form validation helper
export const validateForm = (formData, validationRules) => {
  const errors = {};

  Object.keys(validationRules).forEach(field => {
    const rules = validationRules[field];
    const value = formData[field];

    if (rules.required && (!value || value.toString().trim() === '')) {
      errors[field] = rules.required;
      return;
    }

    if (value && rules.validator && !rules.validator(value)) {
      errors[field] = rules.message || 'Invalid input';
    }

    if (value && rules.minLength && value.length < rules.minLength) {
      errors[field] = `Minimum length is ${rules.minLength} characters`;
    }

    if (value && rules.maxLength && value.length > rules.maxLength) {
      errors[field] = `Maximum length is ${rules.maxLength} characters`;
    }
  });

  return errors;
};

// Password strength checker
export const checkPasswordStrength = (password) => {
  let strength = 0;
  let feedback = [];

  if (password.length >= 8) {
    strength += 1;
  } else {
    feedback.push('Use at least 8 characters');
  }

  if (/[a-z]/.test(password)) {
    strength += 1;
  } else {
    feedback.push('Include lowercase letters');
  }

  if (/[A-Z]/.test(password)) {
    strength += 1;
  } else {
    feedback.push('Include uppercase letters');
  }

  if (/\d/.test(password)) {
    strength += 1;
  } else {
    feedback.push('Include numbers');
  }

  if (/[^a-zA-Z\d]/.test(password)) {
    strength += 1;
  } else {
    feedback.push('Include special characters');
  }

  const strengthLevels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const colors = ['#e74c3c', '#e67e22', '#f39c12', '#f1c40f', '#27ae60'];

  return {
    strength,
    level: strengthLevels[Math.min(strength, 4)],
    color: colors[Math.min(strength, 4)],
    feedback
  };
};

// Rate limiting helper
export const rateLimiter = {
  attempts: {},
  
  canAttempt: (key, maxAttempts = 5, windowMs = 15 * 60 * 1000) => {
    const now = Date.now();
    
    if (!this.attempts[key]) {
      this.attempts[key] = [];
    }
    
    // Remove old attempts outside the window
    this.attempts[key] = this.attempts[key].filter(
      timestamp => now - timestamp < windowMs
    );
    
    return this.attempts[key].length < maxAttempts;
  },
  
  recordAttempt: (key) => {
    if (!this.attempts[key]) {
      this.attempts[key] = [];
    }
    this.attempts[key].push(Date.now());
  }
};

// Secure local storage wrapper
export const secureStorage = {
  setItem: (key, value) => {
    try {
      const encrypted = btoa(JSON.stringify(value)); // Simple base64 encoding
      localStorage.setItem(key, encrypted);
    } catch (error) {
      console.error('Error storing data:', error);
    }
  },

  getItem: (key) => {
    try {
      const encrypted = localStorage.getItem(key);
      if (!encrypted) return null;
      return JSON.parse(atob(encrypted));
    } catch (error) {
      console.error('Error retrieving data:', error);
      return null;
    }
  },

  removeItem: (key) => {
    localStorage.removeItem(key);
  },

  clear: () => {
    localStorage.clear();
  }
};

// CSRF token helper (for future enhancement)
export const csrfToken = {
  generate: () => {
    return Math.random().toString(36).substr(2, 9);
  },
  
  validate: (token) => {
    // In a real application, this would validate against server-generated token
    return token && token.length > 0;
  }
};

// Error message sanitizer
export const sanitizeErrorMessage = (message) => {
  if (typeof message !== 'string') return 'An error occurred';
  
  // Remove any potential sensitive information
  const sanitized = message
    .replace(/password/gi, '***')
    .replace(/token/gi, '***')
    .replace(/secret/gi, '***')
    .replace(/key/gi, '***');
    
  return sanitized;
};