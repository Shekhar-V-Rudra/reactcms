import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Card, Button, Alert } from 'react-bootstrap'
import { FaArrowLeft, FaEdit, FaSpinner } from 'react-icons/fa'
import CustomerForm from '../components/customer/CustomerForm'
import customerService from '../services/customerService'
import LoadingSpinner from '../components/common/LoadingSpinner'

const EditCustomer = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [customer, setCustomer] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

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

  const handleSuccess = () => {
    // Navigate to customer list after successful update
    navigate('/customers')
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
      <div className="edit-customer fade-in">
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
      <div className="edit-customer fade-in">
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
    <div className="edit-customer fade-in">
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
        <div>
          <h4 className="mb-1">
            <FaEdit className="me-2" />
            Edit Customer
          </h4>
          <p className="text-muted mb-0">
            Editing <strong>{customer.name}</strong>
          </p>
        </div>
        <div className="d-flex gap-2 mt-3 mt-md-0">
          <Button
            as={Link}
            to={`/customers/view/${customer.id}`}
            variant="outline-info"
            className="d-flex align-items-center gap-2"
          >
            View Details
          </Button>
          <Button
            as={Link}
            to="/customers"
            variant="outline-secondary"
            className="d-flex align-items-center gap-2"
          >
            <FaArrowLeft /> Back to List
          </Button>
        </div>
      </div>

      {/* Form Card */}
      <Card>
        <Card.Body className="p-4">
          <CustomerForm customer={customer} onSuccess={handleSuccess} isEdit />
        </Card.Body>
      </Card>
    </div>
  )
}

export default EditCustomer