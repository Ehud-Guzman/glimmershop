// Email validation
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Password validation
export const validatePassword = (password) => {
  const minLength = 6;
  return password.length >= minLength;
};

// Required field validation
export const validateRequired = (value) => {
  return value !== null && value !== undefined && value.toString().trim() !== '';
};

// Number validation
export const validateNumber = (value, min = null, max = null) => {
  const num = Number(value);
  if (isNaN(num)) return false;
  if (min !== null && num < min) return false;
  if (max !== null && num > max) return false;
  return true;
};

// URL validation
export const validateURL = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// Phone number validation
export const validatePhone = (phone) => {
  const re = /^\+?[\d\s-()]{10,}$/;
  return re.test(phone);
};

// Credit card validation (basic)
export const validateCreditCard = (cardNumber) => {
  const re = /^[0-9]{13,19}$/;
  return re.test(cardNumber.replace(/\s/g, ''));
};

// Form validator
export const createValidator = (rules) => {
  return (data) => {
    const errors = {};
    
    Object.keys(rules).forEach(field => {
      const value = data[field];
      const fieldRules = rules[field];
      
      for (const rule of fieldRules) {
        if (rule.required && !validateRequired(value)) {
          errors[field] = rule.message || `${field} is required`;
          break;
        }
        
        if (rule.email && !validateEmail(value)) {
          errors[field] = rule.message || 'Invalid email address';
          break;
        }
        
        if (rule.minLength && value.length < rule.minLength) {
          errors[field] = rule.message || `Minimum ${rule.minLength} characters required`;
          break;
        }
        
        if (rule.custom && !rule.validator(value)) {
          errors[field] = rule.message || 'Invalid value';
          break;
        }
      }
    });
    
    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  };
};