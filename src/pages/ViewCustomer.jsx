import React, { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { Card, Button, Badge, Row, Col, Alert, Table } from 'react-bootstrap'
import {
  FaArrowLeft,
  FaEdit,
  FaTrash,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUser,
} from 'react-icons/fa'
import customerService from '../services/customerService'
import LoadingSpinner from '../components/common/LoadingSpinner'

const ViewCustomer = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [customer, setCustomer] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    fetchCustomer()
  }, [id])

  const fetchCustomer = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await customerService.getCustomer(id)

      if (response.success) {
        setCustomer(response.data.customer)
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch customer')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this customer? This action cannot be undone.')) {
      return
    }

    try {
      setDeleting(true)
      const response = await customerService.deleteCustomer(id)

      if (response.success) {
        navigate('/customers', {
          state: { message: 'Customer deleted successfully' },
        })
      }
    } catch (err) {
      setError(err.message || 'Failed to delete customer')
    } finally {
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <LoadingSpinner size="lg" text="Loading customer..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="view-customer fade-in">
        <Alert variant="danger" className="mb-4">
          {error}
        </Alert>
        <Button as={Link} to="/customers" variant="outline-secondary">
          <FaArrowLeft className="me-2" /> Back to Customers
        </Button>
      </div>
    )
  }

  if (!customer) {
    return (
      <div className="view-customer fade-in">
        <Alert variant="warning" className="mb-4">
          Customer not found
        </Alert>
        <Button as={Link} to="/customers" variant="outline-secondary">
          <FaArrowLeft className="me-2" /> Back to Customers
        </Button>
      </div>
    )
  }

  return (
    <div className="view-customer fade-in">
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
        <div>
          <h4 className="mb-1">
            <FaUser className="me-2" />
            Customer Details
          </h4>
          <p className="text-muted mb-0">
            Viewing details for <strong>{customer.name}</strong>
          </p>
        </div>
        <div className="d-flex gap-2 mt-3 mt-md-0">
          <Button
            as={Link}
            to="/customers"
            variant="outline-secondary"
            className="d-flex align-items-center gap-2"
          >
            <FaArrowLeft /> Back to List
          </Button>
          <Button
            as={Link}
            to={`/customers/edit/${customer.id}`}
            variant="outline-primary"
            className="d-flex align-items-center gap-2"
          >
            <FaEdit /> Edit
          </Button>
          <Button
            variant="outline-danger"
            className="d-flex align-items-center gap-2"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? (
              <>
                <span className="spinner-border spinner-border-sm" /> Deleting...
              </>
            ) : (
              <>
                <FaTrash /> Delete
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Customer Details */}
      <Row>
        {/* Main Info Card */}
        <Col lg={8} className="mb-4">
          <Card className="h-100">
            <Card.Header className="bg-white py-3">
              <h5 className="mb-0">Customer Information</h5>
            </Card.Header>
            <Card.Body>
              <Table borderless className="mb-0">
                <tbody>
                  <tr>
                    <td className="text-muted" style={{ width: '150px' }}>
                      <FaUser className="me-2" /> Full Name
                    </td>
                    <td className="fw-medium">{customer.name}</td>
                  </tr>
                  <tr>
                    <td className="text-muted">
                      <FaEnvelope className="me-2" /> Email
                    </td>
                    <td>
                      <a href={`mailto:${customer.email}`} className="text-decoration-none">
                        {customer.email}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="text-muted">
                      <FaPhone className="me-2" /> Mobile
                    </td>
                    <td>
                      <a href={`tel:${customer.mobile}`} className="text-decoration-none">
                        {customer.mobile}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td className="text-muted">
                      <FaMapMarkerAlt className="me-2" /> Address
                    </td>
                    <td>{customer.address || 'Not provided'}</td>
                  </tr>
                  <tr>
                    <td className="text-muted">
                      <FaCalendarAlt className="me-2" /> Created
                    </td>
                    <td>{new Date(customer.createdAt).toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td className="text-muted">
                      <FaCalendarAlt className="me-2" /> Last Updated
                    </td>
                    <td>{new Date(customer.updatedAt).toLocaleString()}</td>
                  </tr>
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>

        {/* Status Card */}
        <Col lg={4} className="mb-4">
          <Card className="h-100">
            <Card.Header className="bg-white py-3">
              <h5 className="mb-0">Status</h5>
            </Card.Header>
            <Card.Body>
              <div className="text-center mb-4">
                <div
                  className={`rounded-circle mx-auto mb-3 d-flex align-items-center justify-content-center ${
                    customer.status === 'active' ? 'bg-success' : 'bg-danger'
                  }`}
                  style={{ width: '100px', height: '100px' }}
                >
                  <FaUser className="text-white" style={{ fontSize: '40px' }} />
                </div>
                <h4 className="mb-2">{customer.name}</h4>
                <Badge bg={customer.status === 'active' ? 'success' : 'danger'} className="fs-6 px-3 py-2">
                  {customer.status === 'active' ? 'Active' : 'Inactive'}
                </Badge>
              </div>

              <hr />

              <div className="d-grid gap-2">
                <Button
                  as={Link}
                  to={`/customers/edit/${customer.id}`}
                  variant="outline-primary"
                >
                  <FaEdit className="me-2" /> Edit Customer
                </Button>
                <Button
                  variant="outline-danger"
                  onClick={handleDelete}
                  disabled={deleting}
                >
                  {deleting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" /> Deleting...
                    </>
                  ) : (
                    <>
                      <FaTrash className="me-2" /> Delete Customer
                    </>
                  )}
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default ViewCustomer