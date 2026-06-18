import api from './api'

const authService = {
  // Login user
  login: async (credentials) => {
    try {
      // For demo purposes, simulate API call with mock data
      // In production, replace with actual API call
      // const response = await api.post('/auth/login', credentials)
      
      // Mock authentication for demo
      await new Promise(resolve => setTimeout(resolve, 800))
      
      if (credentials.email === 'admin@example.com' && credentials.password === 'password') {
        const mockResponse = {
          success: true,
          data: {
            user: {
              id: 1,
              name: 'Admin User',
              email: 'admin@example.com',
              role: 'admin',
              avatar: null,
            },
            token: 'mock_jwt_token_' + Date.now(),
          },
          message: 'Login successful',
        }
        return mockResponse
      } else {
        throw {
          response: {
            status: 401,
            data: {
              success: false,
              message: 'Invalid email or password',
            },
          },
        }
      }
    } catch (error) {
      throw error
    }
  },

  // Logout user
  logout: async () => {
    try {
      // In production, call logout API
      // await api.post('/auth/logout')
      
      // Mock logout for demo
      await new Promise(resolve => setTimeout(resolve, 300))
      return { success: true, message: 'Logout successful' }
    } catch (error) {
      throw error
    }
  },

  // Get current user
  getCurrentUser: async () => {
    try {
      // In production, fetch current user from API
      // const response = await api.get('/auth/user')
      // return response
      
      // Mock get current user for demo
      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        return {
          success: true,
          data: {
            user: JSON.parse(storedUser),
          },
        }
      }
      throw new Error('User not found')
    } catch (error) {
      throw error
    }
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const token = localStorage.getItem('token')
    const user = localStorage.getItem('user')
    return !!(token && user)
  },

  // Get stored token
  getToken: () => {
    return localStorage.getItem('token')
  },

  // Update user profile
  updateProfile: async (userData) => {
    try {
      // In production, call update API
      // const response = await api.put('/auth/profile', userData)
      
      // Mock update for demo
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        success: true,
        data: {
          user: { ...userData },
        },
        message: 'Profile updated successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Change password
  changePassword: async (passwordData) => {
    try {
      // In production, call change password API
      // const response = await api.put('/auth/password', passwordData)
      
      // Mock change password for demo
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        success: true,
        message: 'Password changed successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Forgot password
  forgotPassword: async (email) => {
    try {
      // In production, call forgot password API
      // const response = await api.post('/auth/forgot-password', { email })
      
      // Mock forgot password for demo
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        success: true,
        message: 'Password reset instructions sent to your email',
      }
    } catch (error) {
      throw error
    }
  },

  // Reset password
  resetPassword: async (token, password) => {
    try {
      // In production, call reset password API
      // const response = await api.post('/auth/reset-password', { token, password })
      
      // Mock reset password for demo
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        success: true,
        message: 'Password reset successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Verify email
  verifyEmail: async (token) => {
    try {
      // In production, call verify email API
      // const response = await api.get(`/auth/verify-email/${token}`)
      
      // Mock verify email for demo
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        success: true,
        message: 'Email verified successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Resend verification email
  resendVerificationEmail: async () => {
    try {
      // In production, call resend verification email API
      // const response = await api.post('/auth/resend-verification')
      
      // Mock resend verification email for demo
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        success: true,
        message: 'Verification email sent successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Refresh token
  refreshToken: async () => {
    try {
      // In production, call refresh token API
      // const response = await api.post('/auth/refresh-token')
      
      // Mock refresh token for demo
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        success: true,
        data: {
          token: 'new_mock_jwt_token_' + Date.now(),
        },
        message: 'Token refreshed successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Get user sessions
  getSessions: async () => {
    try {
      // In production, call get sessions API
      // const response = await api.get('/auth/sessions')
      
      // Mock get sessions for demo
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        success: true,
        data: {
          sessions: [
            {
              id: 1,
              device: 'Chrome on Windows',
              location: 'New York, USA',
              lastActive: '2024-01-15 10:30:00',
              current: true,
            },
          ],
        },
        message: 'Sessions retrieved successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Revoke session
  revokeSession: async (sessionId) => {
    try {
      // In production, call revoke session API
      // const response = await api.delete(`/auth/sessions/${sessionId}`)
      
      // Mock revoke session for demo
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        success: true,
        message: 'Session revoked successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Revoke all sessions
  revokeAllSessions: async () => {
    try {
      // In production, call revoke all sessions API
      // const response = await api.delete('/auth/sessions')
      
      // Mock revoke all sessions for demo
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        success: true,
        message: 'All sessions revoked successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Enable 2FA
  enable2FA: async () => {
    try {
      // In production, call enable 2FA API
      // const response = await api.post('/auth/2fa/enable')
      
      // Mock enable 2FA for demo
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        success: true,
        data: {
          qrCodeUrl: 'https://example.com/qr-code',
          secret: 'mock-secret-key',
        },
        message: '2FA enabled successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Disable 2FA
  disable2FA: async (code) => {
    try {
      // In production, call disable 2FA API
      // const response = await api.post('/auth/2fa/disable', { code })
      
      // Mock disable 2FA for demo
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        success: true,
        message: '2FA disabled successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Verify 2FA
  verify2FA: async (code) => {
    try {
      // In production, call verify 2FA API
      // const response = await api.post('/auth/2fa/verify', { code })
      
      // Mock verify 2FA for demo
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        success: true,
        message: '2FA verified successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Get audit log
  getAuditLog: async (params) => {
    try {
      // In production, call get audit log API
      // const response = await api.get('/auth/audit-log', { params })
      
      // Mock get audit log for demo
      await new Promise(resolve => setTimeout(resolve, 500))
      return {
        success: true,
        data: {
          logs: [
            {
              id: 1,
              action: 'Login',
              details: 'User logged in successfully',
              ipAddress: '192.168.1.1',
              userAgent: 'Chrome on Windows',
              createdAt: '2024-01-15 10:30:00',
            },
          ],
          meta: {
            current_page: 1,
            last_page: 1,
            per_page: 10,
            total: 1,
          },
        },
        message: 'Audit log retrieved successfully',
      }
    } catch (error) {
      throw error
    }
  },
}

export default authService