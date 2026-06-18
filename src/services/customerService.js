import api from './api'

// Mock customer data for demo
let mockCustomers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    mobile: '+1 555-0101',
    address: '123 Main St, New York, NY 10001',
    status: 'active',
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-15T14:30:00Z',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    mobile: '+1 555-0102',
    address: '456 Oak Ave, Los Angeles, CA 90001',
    status: 'active',
    createdAt: '2024-01-11T09:00:00Z',
    updatedAt: '2024-01-16T11:00:00Z',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob.johnson@example.com',
    mobile: '+1 555-0103',
    address: '789 Pine Rd, Chicago, IL 60601',
    status: 'inactive',
    createdAt: '2024-01-12T08:00:00Z',
    updatedAt: '2024-01-14T16:00:00Z',
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice.brown@example.com',
    mobile: '+1 555-0104',
    address: '321 Elm St, Houston, TX 77001',
    status: 'active',
    createdAt: '2024-01-13T11:00:00Z',
    updatedAt: '2024-01-17T09:30:00Z',
  },
  {
    id: 5,
    name: 'Charlie Davis',
    email: 'charlie.davis@example.com',
    mobile: '+1 555-0105',
    address: '654 Maple Dr, Phoenix, AZ 85001',
    status: 'inactive',
    createdAt: '2024-01-14T07:00:00Z',
    updatedAt: '2024-01-15T13:00:00Z',
  },
  {
    id: 6,
    name: 'Diana Wilson',
    email: 'diana.wilson@example.com',
    mobile: '+1 555-0106',
    address: '987 Cedar Ln, Philadelphia, PA 19101',
    status: 'active',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-18T08:00:00Z',
  },
  {
    id: 7,
    name: 'Edward Martinez',
    email: 'edward.martinez@example.com',
    mobile: '+1 555-0107',
    address: '147 Birch St, San Antonio, TX 78201',
    status: 'active',
    createdAt: '2024-01-16T09:00:00Z',
    updatedAt: '2024-01-19T11:30:00Z',
  },
  {
    id: 8,
    name: 'Fiona Anderson',
    email: 'fiona.anderson@example.com',
    mobile: '+1 555-0108',
    address: '258 Spruce Ave, San Diego, CA 92101',
    status: 'inactive',
    createdAt: '2024-01-17T08:30:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
  },
]

const customerService = {
  // Get all customers with pagination, search, and filters
  getCustomers: async (params = {}) => {
    try {
      // In production, replace with actual API call
      // const response = await api.get('/customers', { params })
      // return response

      // Mock implementation for demo
      await new Promise(resolve => setTimeout(resolve, 500))

      const page = parseInt(params.page) || 1
      const limit = parseInt(params.limit) || 10
      const search = params.search || ''
      const status = params.status || ''

      // Filter customers
      let filteredCustomers = [...mockCustomers]

      // Search filter
      if (search) {
        const searchLower = search.toLowerCase()
        filteredCustomers = filteredCustomers.filter(
          customer =>
            customer.name.toLowerCase().includes(searchLower) ||
            customer.email.toLowerCase().includes(searchLower) ||
            customer.mobile.toLowerCase().includes(searchLower)
        )
      }

      // Status filter
      if (status) {
        filteredCustomers = filteredCustomers.filter(
          customer => customer.status === status
        )
      }

      // Sort by created date (newest first)
      filteredCustomers.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      )

      // Pagination
      const total = filteredCustomers.length
      const lastPage = Math.ceil(total / limit)
      const startIndex = (page - 1) * limit
      const endIndex = startIndex + limit
      const paginatedCustomers = filteredCustomers.slice(startIndex, endIndex)

      return {
        success: true,
        data: {
          customers: paginatedCustomers,
          meta: {
            current_page: page,
            last_page: lastPage,
            per_page: limit,
            total: total,
          },
        },
        message: 'Customers retrieved successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Get single customer by ID
  getCustomer: async (id) => {
    try {
      // In production, replace with actual API call
      // const response = await api.get(`/customers/${id}`)
      // return response

      // Mock implementation for demo
      await new Promise(resolve => setTimeout(resolve, 300))

      const customer = mockCustomers.find(c => c.id === parseInt(id))

      if (!customer) {
        throw {
          response: {
            status: 404,
            data: {
              success: false,
              message: 'Customer not found',
            },
          },
        }
      }

      return {
        success: true,
        data: {
          customer,
        },
        message: 'Customer retrieved successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Create new customer
  createCustomer: async (customerData) => {
    try {
      // In production, replace with actual API call
      // const response = await api.post('/customers', customerData)
      // return response

      // Mock implementation for demo
      await new Promise(resolve => setTimeout(resolve, 600))

      // Check if email already exists
      const existingCustomer = mockCustomers.find(
        c => c.email.toLowerCase() === customerData.email.toLowerCase()
      )

      if (existingCustomer) {
        throw {
          response: {
            status: 422,
            data: {
              success: false,
              message: 'Validation failed',
              errors: {
                email: ['Email already exists'],
              },
            },
          },
        }
      }

      const newCustomer = {
        id: Math.max(...mockCustomers.map(c => c.id), 0) + 1,
        ...customerData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      mockCustomers.push(newCustomer)

      return {
        success: true,
        data: {
          customer: newCustomer,
        },
        message: 'Customer created successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Update customer
  updateCustomer: async (id, customerData) => {
    try {
      // In production, replace with actual API call
      // const response = await api.put(`/customers/${id}`, customerData)
      // return response

      // Mock implementation for demo
      await new Promise(resolve => setTimeout(resolve, 600))

      const customerIndex = mockCustomers.findIndex(c => c.id === parseInt(id))

      if (customerIndex === -1) {
        throw {
          response: {
            status: 404,
            data: {
              success: false,
              message: 'Customer not found',
            },
          },
        }
      }

      // Check if email already exists (excluding current customer)
      const existingCustomer = mockCustomers.find(
        c => c.id !== parseInt(id) && c.email.toLowerCase() === customerData.email.toLowerCase()
      )

      if (existingCustomer) {
        throw {
          response: {
            status: 422,
            data: {
              success: false,
              message: 'Validation failed',
              errors: {
                email: ['Email already exists'],
              },
            },
          },
        }
      }

      const updatedCustomer = {
        ...mockCustomers[customerIndex],
        ...customerData,
        updatedAt: new Date().toISOString(),
      }

      mockCustomers[customerIndex] = updatedCustomer

      return {
        success: true,
        data: {
          customer: updatedCustomer,
        },
        message: 'Customer updated successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Delete customer
  deleteCustomer: async (id) => {
    try {
      // In production, replace with actual API call
      // const response = await api.delete(`/customers/${id}`)
      // return response

      // Mock implementation for demo
      await new Promise(resolve => setTimeout(resolve, 400))

      const customerIndex = mockCustomers.findIndex(c => c.id === parseInt(id))

      if (customerIndex === -1) {
        throw {
          response: {
            status: 404,
            data: {
              success: false,
              message: 'Customer not found',
            },
          },
        }
      }

      mockCustomers.splice(customerIndex, 1)

      return {
        success: true,
        data: null,
        message: 'Customer deleted successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Delete multiple customers
  deleteMultipleCustomers: async (ids) => {
    try {
      // In production, replace with actual API call
      // const response = await api.post('/customers/bulk-delete', { ids })
      // return response

      // Mock implementation for demo
      await new Promise(resolve => setTimeout(resolve, 600))

      const deletedIds = []
      const notFoundIds = []

      ids.forEach((id) => {
        const customerIndex = mockCustomers.findIndex(c => c.id === parseInt(id))
        if (customerIndex !== -1) {
          mockCustomers.splice(customerIndex, 1)
          deletedIds.push(id)
        } else {
          notFoundIds.push(id)
        }
      })

      return {
        success: true,
        data: {
          deleted: deletedIds,
          notFound: notFoundIds,
        },
        message: `${deletedIds.length} customer(s) deleted successfully`,
      }
    } catch (error) {
      throw error
    }
  },

  // Update customer status
  updateCustomerStatus: async (id, status) => {
    try {
      // In production, replace with actual API call
      // const response = await api.patch(`/customers/${id}/status`, { status })
      // return response

      // Mock implementation for demo
      await new Promise(resolve => setTimeout(resolve, 300))

      const customerIndex = mockCustomers.findIndex(c => c.id === parseInt(id))

      if (customerIndex === -1) {
        throw {
          response: {
            status: 404,
            data: {
              success: false,
              message: 'Customer not found',
            },
          },
        }
      }

      mockCustomers[customerIndex].status = status
      mockCustomers[customerIndex].updatedAt = new Date().toISOString()

      return {
        success: true,
        data: {
          customer: mockCustomers[customerIndex],
        },
        message: `Customer status updated to ${status}`,
      }
    } catch (error) {
      throw error
    }
  },

  // Get customer statistics
  getCustomerStats: async () => {
    try {
      // In production, replace with actual API call
      // const response = await api.get('/customers/stats')
      // return response

      // Mock implementation for demo
      await new Promise(resolve => setTimeout(resolve, 300))

      const total = mockCustomers.length
      const active = mockCustomers.filter(c => c.status === 'active').length
      const inactive = mockCustomers.filter(c => c.status === 'inactive').length

      // Get recent customers (last 7 days)
      const sevenDaysAgo = new Date()
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
      const recent = mockCustomers.filter(
        c => new Date(c.createdAt) >= sevenDaysAgo
      ).length

      return {
        success: true,
        data: {
          stats: {
            total,
            active,
            inactive,
            recent,
          },
        },
        message: 'Customer statistics retrieved successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Export customers
  exportCustomers: async (format = 'csv') => {
    try {
      // In production, replace with actual API call
      // const response = await api.get(`/customers/export?format=${format}`, {
      //   responseType: 'blob'
      // })
      // return response

      // Mock implementation for demo
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Create CSV content
      const headers = ['ID', 'Name', 'Email', 'Mobile', 'Address', 'Status', 'Created At']
      const rows = mockCustomers.map(c => [
        c.id,
        c.name,
        c.email,
        c.mobile,
        c.address,
        c.status,
        new Date(c.createdAt).toLocaleString(),
      ])

      const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')

      return {
        success: true,
        data: {
          content: csvContent,
          filename: `customers_export_${new Date().toISOString().split('T')[0]}.csv`,
        },
        message: 'Customers exported successfully',
      }
    } catch (error) {
      throw error
    }
  },

  // Import customers
  importCustomers: async (file) => {
    try {
      // In production, replace with actual API call
      // const formData = new FormData()
      // formData.append('file', file)
      // const response = await api.post('/customers/import', formData, {
      //   headers: { 'Content-Type': 'multipart/form-data' }
      // })
      // return response

      // Mock implementation for demo
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Simulate import (add mock customers)
      const importedCount = 3
      for (let i = 0; i < importedCount; i++) {
        const newId = Math.max(...mockCustomers.map(c => c.id), 0) + 1
        mockCustomers.push({
          id: newId,
          name: `Imported Customer ${newId}`,
          email: `imported${newId}@example.com`,
          mobile: `+1 555-${String(newId).padStart(4, '0')}`,
          address: `Imported Address ${newId}`,
          status: Math.random() > 0.3 ? 'active' : 'inactive',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        })
      }

      return {
        success: true,
        data: {
          imported: importedCount,
          failed: 0,
        },
        message: `${importedCount} customer(s) imported successfully`,
      }
    } catch (error) {
      throw error
    }
  },
}

export default customerService