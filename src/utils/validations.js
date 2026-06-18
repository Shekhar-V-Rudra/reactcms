// Validation utilities for forms

// Email validation
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Phone/Mobile validation (supports various formats)
export const isValidMobile = (mobile) => {
  // Allows digits, spaces, hyphens, parentheses, and plus sign
  const mobileRegex = /^[\d\s\-\+\(\)]+$/
  return mobileRegex.test(mobile) && mobile.replace(/\D/g, '').length >= 7
}

// Name validation (letters, spaces, hyphens, apostrophes)
export const isValidName = (name) => {
  const nameRegex = /^[a-zA-Z\s\-'']+$/
  return nameRegex.test(name) && name.trim().length >= 2
}

// Password validation
export const isValidPassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/
  return passwordRegex.test(password)
}

// Required field validation
export const isRequired = (value) => {
  if (typeof value === 'string') {
    return value.trim().length > 0
  }
  return value !== null && value !== undefined
}

// Max length validation
export const maxLength = (value, max) => {
  if (typeof value === 'string') {
    return value.length <= max
  }
  return true
}

// Min length validation
export const minLength = (value, min) => {
  if (typeof value === 'string') {
    return value.length >= min
  }
  return true
}

// URL validation
export const isValidURL = (url) => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

// Form validation helper
export const validateField = (value, rules) => {
  const errors = []

  for (const rule of rules) {
    switch (rule.type) {
      case 'required':
        if (!isRequired(value)) {
          errors.push(rule.message || 'This field is required')
        }
        break
      case 'email':
        if (value && !isValidEmail(value)) {
          errors.push(rule.message || 'Please enter a valid email address')
        }
        break
      case 'mobile':
        if (value && !isValidMobile(value)) {
          errors.push(rule.message || 'Please enter a valid mobile number')
        }
        break
      case 'minLength':
        if (value && !minLength(value, rule.value)) {
          errors.push(rule.message || `Minimum ${rule.value} characters required`)
        }
        break
      case 'maxLength':
        if (value && !maxLength(value, rule.value)) {
          errors.push(rule.message || `Maximum ${rule.value} characters allowed`)
        }
        break
      case 'password':
        if (value && !isValidPassword(value)) {
          errors.push(rule.message || 'Password must be at least 8 characters with uppercase, lowercase, and number')
        }
        break
      case 'match':
        if (value !== rule.compareValue) {
          errors.push(rule.message || 'Fields do not match')
        }
        break
      case 'custom':
        if (rule.validator && !rule.validator(value)) {
          errors.push(rule.message || 'Invalid value')
        }
        break
      default:
        break
    }
  }

  return errors
}

// Validate entire form
export const validateForm = (values, validationSchema) => {
  const formErrors = {}
  let isValid = true

  for (const field in validationSchema) {
    const fieldErrors = validateField(values[field], validationSchema[field])
    if (fieldErrors.length > 0) {
      formErrors[field] = fieldErrors[0] // Take first error
      isValid = false
    }
  }

  return { isValid, errors: formErrors }
}

export default {
  isValidEmail,
  isValidMobile,
  isValidName,
  isValidPassword,
  isRequired,
  maxLength,
  minLength,
  isValidURL,
  validateField,
  validateForm,
}