import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { Card, Button, Badge, Form, InputGroup, Dropdown, Alert, Row, Col } from 'react-bootstrap'
import {
  FaSearch,
  FaPlus,
  FaEye,
  FaEdit,
  FaTrash,
  FaFilter,
  FaDownload,
  FaSync,
  FaCheck,
  FaTimes,
} from 'react-icons/fa'
import customerService from '../services/customerService'
import Pagination from '../components/common/Pagination'
import LoadingSpinner, { TableSkeleton } from '../components/common/LoadingSpinner'

const CustomerList = () => {
  // State
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Pagination state
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    perPage: 10,
    total: 0,
  })

  // Search and filter state
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  // Selection state
  const [selectedCustomers, setSelectedCustomers] = useState([])
  const [selectAll, setSelectAll] = useState(false)

  // Delete confirmation
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [customerToDelete, setCustomerToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery)
      setPagination((prev) => ({ ...prev, currentPage: 1 }))
    }, 500)

    return () => clearTimeout(timer)
  }, [searchQuery])

  // Fetch customers
  const fetchCustomers = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const params = {
        page: pagination.currentPage,
        limit: pagination.perPage,
        search: debouncedSearch,
        status: statusFilter,
      }

      const response = await customerService.getCustomers(params)

      if (response.success) {
        setCustomers(response.data.customers)
        setPagination((prev) => ({
          ...prev,
          totalPages: response.data.meta.last_page,
          total: response.data.meta.total,
        }))
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch customers')
    } finally {
      setLoading(false)
    }
  }, [pagination.currentPage, pagination.perPage, debouncedSearch, statusFilter])

  // Fetch customers on mount and when dependencies change
  useEffect(() => {
    fetchCustomers()
  }, [fetchCustomers])

  // Handle page change
  const handlePageChange = (page) => {
    setPagination((prev) => ({ ...prev, currentPage: page }))
  }

  // Handle page size change
  const handlePageSizeChange = (size) => {
    setPagination((prev) => ({ ...prev, perPage: size, currentPage: 1 }))
  }

  // Handle search
  const handleSearch = (e) => {
    setSearchQuery(e.target.value)
  }

  // Handle status filter
  const handleStatusFilter = (status) => {
    setStatusFilter(status)
    setPagination((prev) => ({ ...prev, currentPage: 1 }))
  }

  // Clear filters
  const clearFilters = () => {
    setSearchQuery('')
    setStatusFilter('')
    setPagination((prev) => ({ ...prev, currentPage: 1 }))
  }

  // Handle select all
  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedCustomers([])
    } else {
      setSelectedCustomers(customers.map((c) => c.id))
    }
    setSelectAll(!selectAll)
  }

  // Handle individual select
  const handleSelectCustomer = (id) => {
    if (selectedCustomers.includes(id)) {
      setSelectedCustomers(selectedCustomers.filter((cid) => cid !== id))
      setSelectAll(false)
    } else {
      setSelectedCustomers([...selectedCustomers, id])
      if (selectedCustomers.length + 1 === customers.length) {
        setSelectAll(true)
      }
    }
  }

  // Handle delete
  const handleDelete = (customer) => {
    setCustomerToDelete(customer)
    setShowDeleteConfirm(true)
  }

  // Confirm delete
  const confirmDelete = async () => {
    if (!customerToDelete) return

    try {
      setDeleting(true)
      const response = await customerService.deleteCustomer(customerToDelete.id)

      if (response.success) {
        // Remove from list
        setCustomers(customers.filter((c) => c.id !== customerToDelete.id))
        setPagination((prev) => ({ ...prev, total: prev.total - 1 }))

        // Remove from selection if selected
        if (selectedCustomers.includes(customerToDelete.id)) {
          setSelectedCustomers(selectedCustomers.filter((id) => id !== customerToDelete.id))
        }

        // Show success message (you can add toast notification here)
      }
    } catch (err) {
      setError(err.message || 'Failed to delete customer')
    } finally {
      setDeleting(false)
      setShowDeleteConfirm(false)
      setCustomerToDelete(null)
    }
  }

  // Handle bulk delete
  const handleBulkDelete = async () => {
    if (selectedCustomers.length === 0) return

    if (!window.confirm(`Are you sure you want to delete ${selectedCustomers.length} selected customers?`)) {
      return
    }

    try {
      setLoading(true)
      const response = await customerService.deleteMultipleCustomers(selectedCustomers)

      if (response.success) {
        // Refresh the list
        fetchCustomers()
        setSelectedCustomers([])
        setSelectAll(false)
      }
    } catch (err) {
      setError(err.message || 'Failed to delete customers')
    } finally {
      setLoading(false)
    }
  }

  // Export customers
  const handleExport = async () => {
    try {
      const response = await customerService.exportCustomers('csv')

      if (response.success) {
        // Create and download file
        const blob = new Blob([response.data.content], { type: 'text/csv' })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = response.data.filename
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      }
    } catch (err) {
      setError(err.message || 'Failed to export customers')
    }
  }

  return (
    <div className="customer-list">
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
        <div>
          <h4 className="mb-1">Customers</h4>
          <p className="text-muted mb-0">Manage your customer database</p>
        </div>
        <div className="d-flex gap-2 mt-3 mt-md-0">
          <Button variant="outline-secondary" onClick={handleExport}>
            <FaDownload className="me-2" /> Export
          </Button>
          <Button as={Link} to="/customers/add" variant="primary">
            <FaPlus className="me-2" /> Add Customer
          </Button>
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <Alert variant="danger" dismissible onClose={() => setError('')} className="mb-4">
          {error}
        </Alert>
      )}

      {/* Filters */}
      <Card className="mb-4">
        <Card.Body>
          <Row className="g-3 align-items-end">
            <Col md={4}>
              <Form.Group>
                <Form.Label className="small text-muted">Search</Form.Label>
                <InputGroup>
                  <InputGroup.Text>
                    <FaSearch className="text-muted" />
                  </InputGroup.Text>
                  <Form.Control
                    type="text"
                    placeholder="Search by name, email, mobile..."
                    value={searchQuery}
                    onChange={handleSearch}
                  />
                  {searchQuery && (
                    <Button variant="outline-secondary" onClick={() => setSearchQuery('')}>
                      <FaTimes />
                    </Button>
                  )}
                </InputGroup>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label className="small text-muted">Status</Form.Label>
                <Form.Select value={statusFilter} onChange={(e) => handleStatusFilter(e.target.value)}>
                  <option value="">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={5} className="d-flex justify-content-md-end gap-2">
              <Button variant="outline-secondary" onClick={fetchCustomers}>
                <FaSync className={loading ? 'fa-spin' : ''} /> Refresh
              </Button>
              {(searchQuery || statusFilter) && (
                <Button variant="outline-danger" onClick={clearFilters}>
                  <FaTimes /> Clear Filters
                </Button>
              )}
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Bulk Actions */}
      {selectedCustomers.length > 0 && (
        <Alert variant="info" className="d-flex justify-content-between align-items-center mb-4">
          <span>
            <strong>{selectedCustomers.length}</strong> customer(s) selected
          </span>
          <div className="d-flex gap-2">
            <Button variant="outline-danger" size="sm" onClick={handleBulkDelete}>
              <FaTrash className="me-1" /> Delete Selected
            </Button>
            <Button variant="outline-secondary" size="sm" onClick={() => { setSelectedCustomers([]); setSelectAll(false); }}>
              <FaTimes className="me-1" /> Clear Selection
            </Button>
          </div>
        </Alert>
      )}

      {/* Customers Table */}
      <Card>
        <Card.Body className="p-0">
          {loading ? (
            <TableSkeleton rows={5} columns={7} />
          ) : (
            <div className="table-responsive">
              <Table hover className="mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="border-0">
                      <Form.Check
                        type="checkbox"
                        checked={selectAll}
                        onChange={handleSelectAll}
                      />
                    </th>
                    <th className="border-0">Name</th>
                    <th className="border-0">Email</th>
                    <th className="border-0">Mobile</th>
                    <th className="border-0">Status</th>
                    <th className="border-0">Created</th>
                    <th className="border-0 text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.length > 0 ? (
                    customers.map((customer) => (
                      <tr key={customer.id}>
                        <td>
                          <Form.Check
                            type="checkbox"
                            checked={selectedCustomers.includes(customer.id)}
                            onChange={() => handleSelectCustomer(customer.id)}
                          />
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <div
                              className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2"
                              style={{ width: '32px', height: '32px', fontSize: '12px', fontWeight: 600 }}
                            >
                              {customer.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="fw-medium">{customer.name}</span>
                          </div>
                        </td>
                        <td>{customer.email}</td>
                        <td>{customer.mobile}</td>
                        <td>
                          <Badge bg={customer.status === 'active' ? 'success' : 'danger'}>
                            {customer.status}
                          </Badge>
                        </td>
                        <td>{new Date(customer.createdAt).toLocaleDateString()}</td>
                        <td className="text-end">
                          <Button
                            as={Link}
                            to={`/customers/view/${customer.id}`}
                            variant="light"
                            size="sm"
                            className="btn-icon me-1"
                            title="View"
                          >
                            <FaEye />
                          </Button>
                          <Button
                            as={Link}
                            to={`/customers/edit/${customer.id}`}
                            variant="light"
                            size="sm"
                            className="btn-icon me-1"
                            title="Edit"
                          >
                            <FaEdit />
                          </Button>
                          <Button
                            variant="light"
                            size="sm"
                            className="btn-icon text-danger"
                            title="Delete"
                            onClick={() => handleDelete(customer)}
                          >
                            <FaTrash />
                          </Button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center py-5">
                        <div className="mb-3">
                          <FaSearch className="text-muted" style={{ fontSize: '3rem', opacity: 0.3 }} />
                        </div>
                        <h6 className="text-muted">No customers found</h6>
                        <p className="text-muted small mb-3">
                          {searchQuery || statusFilter
                            ? 'Try adjusting your search or filters'
                            : 'Get started by adding your first customer'}
                        </p>
                        {!searchQuery && !statusFilter && (
                          <Button as={Link} to="/customers/add" variant="primary" size="sm">
                            <FaPlus className="me-2" /> Add Customer
                          </Button>
                        )}
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>
        <Card.Footer className="bg-white">
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
            totalItems={pagination.total}
            pageSize={pagination.perPage}
            onPageSizeChange={handlePageSizeChange}
            showInfo={customers.length > 0}
          />
        </Card.Footer>
      </Card>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Delete</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowDeleteConfirm(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>
                  Are you sure you want to delete <strong>{customerToDelete?.name}</strong>?
                </p>
                <p className="text-muted small mb-0">This action cannot be undone.</p>
              </div>
              <div className="modal-footer">
                <Button
                  variant="secondary"
                  onClick={() => setShowDeleteConfirm(false)}
                  disabled={deleting}
                >
                  Cancel
                </Button>
                <Button variant="danger" onClick={confirmDelete} disabled={deleting}>
                  {deleting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <FaTrash className="me-2" /> Delete
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CustomerList