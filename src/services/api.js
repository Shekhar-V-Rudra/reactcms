import axios from 'axios'

// Create axios instance with default config
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem('token')
    
    // If token exists, add to headers
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }

    // Add timestamp to prevent caching for GET requests
    if (config.method === 'get') {
      config.params = {
        ...config.params,
        _t: Date.now(),
      }
    }

    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    // Return the response data directly
    return response.data
  },
  (error) => {
    const { response, request, message } = error

    // Handle different types of errors
    if (response) {
      // Server responded with error status
      const { status, data } = response

      // Handle authentication errors
      if (status === 401) {
        // Clear local storage and redirect to login
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        window.location.href = '/login'
        return Promise.reject({
          message: 'Session expired. Please login again.',
          status,
        })
      }

      // Handle forbidden errors
      if (status === 403) {
        return Promise.reject({
          message: 'You do not have permission to perform this action.',
          status,
          errors: data?.errors,
        })
      }

      // Handle not found errors
      if (status === 404) {
        return Promise.reject({
          message: 'The requested resource was not found.',
          status,
        })
      }

      // Handle validation errors (422)
      if (status === 422) {
        return Promise.reject({
          message: data?.message || 'Validation failed. Please check your input.',
          status,
          errors: data?.errors,
        })
      }

      // Handle server errors (500+)
      if (status >= 500) {
        return Promise.reject({
          message: 'An unexpected error occurred. Please try again later.',
          status,
        })
      }

      // Handle other errors
      return Promise.reject({
        message: data?.message || 'An error occurred.',
        status,
        errors: data?.errors,
      })
    } else if (request) {
      // Request was made but no response received
      return Promise.reject({
        message: 'Network error. Please check your internet connection.',
        isNetworkError: true,
      })
    } else {
      // Something happened in setting up the request
      return Promise.reject({
        message: message || 'An unexpected error occurred.',
      })
    }
  }
)

// API Helper Functions
export const handleApiError = (error, setError) => {
  if (error.errors) {
    // Validation errors
    const errorMessages = Object.values(error.errors).flat()
    setError(errorMessages.join(', '))
  } else {
    // General error
    setError(error.message || 'An error occurred. Please try again.')
  }
}

export const formatValidationErrors = (errors) => {
  if (!errors) return {}

  const formattedErrors = {}
  Object.keys(errors).forEach((key) => {
    formattedErrors[key] = Array.isArray(errors[key]) ? errors[key][0] : errors[key]
  })
  return formattedErrors
}

export default api