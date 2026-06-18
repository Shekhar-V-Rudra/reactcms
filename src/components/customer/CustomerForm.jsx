import React, { useState, useEffect } from 'react'
import { Form, Button, Row, Col, Alert } from 'react-bootstrap'
import { FaSave, FaTimes, FaSpinner } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import customerService from '../../services/customerService'

const CustomerForm = ({ customer = null, onSuccess, isEdit = false }) => {
  const navigate = useNavigate()

  const initialFormData = {
    name: '',
    email: '',
    mobile: '',
    address: '',
    status: 'active',
  }

  const [formData, setFormData] = useState(initialFormData)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')

  // Populate form when editing
  useEffect(() => {
    if (customer && isEdit) {
      setFormData({
        name: customer.name || '',
        email: customer.email || '',
        mobile: customer.mobile || '',
        address: customer.address || '',
        status: customer.status || 'active',
      })
    }
  }, [customer, isEdit])

  const validateForm = () => {
    const newErrors = {}

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    } else if (formData.name.length > 100) {
      newErrors.name = 'Name must not exceed 100 characters'
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    // Mobile validation
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required'
    } else if (!/^[\d\s\-\+\(\)]+$/.test(formData.mobile)) {
      newErrors.mobile = 'Please enter a valid mobile number'
    }

    // Address validation (optional)
    if (formData.address && formData.address.length > 500) {
      newErrors.address = 'Address must not exceed 500 characters'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    // Clear field error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    // Clear submit error
    if (submitError) {
      setSubmitError('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      let response

      if (isEdit && customer) {
        response = await customerService.updateCustomer(customer.id, formData)
      } else {
        response = await customerService.createCustomer(formData)
      }

      if (response.success) {
        if (onSuccess) {
          onSuccess(response.data.customer)
        } else {
          navigate('/customers')
        }
      }
    } catch (err) {
      if (err.errors) {
        // Set field-specific errors from API
        setErrors(err.errors)
      }
      setSubmitError(err.message || 'Failed to save customer. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    navigate('/customers')
  }

  return (
    <Form onSubmit={handleSubmit} noValidate>
      {/* Error Alert */}
      {submitError && (
        <Alert variant="danger" dismissible onClose={() => setSubmitError('')} className="mb-4">
          {submitError}
        </Alert>
      )}

      <Row>
        {/* Left Column - Personal Info */}
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Header className="bg-white py-3">
              <h5 className="mb-0">Personal Information</h5>
            </Card.Header>
            <Card.Body>
              <Row>
                <Col md={12} className="mb-3">
                  <Form.Group controlId="name">
                    <Form.Label>
                      Full Name <span className="text-danger">*</span>
                    </Form.Label>
                    <Form.Control
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      isInvalid={!!errors.name}
                      placeholder="Enter full name"
                      required
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.name}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={6} className="mb-3">
                  <Form.Group controlId="email">
                    <Form.Label>
                      Email Address <span className="text-danger">*</span>
                    </Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      isInvalid={!!errors.email}
                      placeholder="Enter email address"
                      required
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.email}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={6} className="mb-3">
                  <Form.Group controlId="mobile">
                    <Form.Label>
                      Mobile Number <span className="text-danger">*</span>
                    </Form.Label>
                    <Form.Control
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      isInvalid={!!errors.mobile}
                      placeholder="Enter mobile number"
                      required
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.mobile}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={12} className="mb-3">
                  <Form.Group controlId="address">
                    <Form.Label>Address</Form.Label>
                    <Form.Control
                      as="textarea"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      isInvalid={!!errors.address}
                      placeholder="Enter address (optional)"
                      rows={3}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.address}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>

        {/* Right Column - Status & Actions */}
        <Col lg={4}>
          <Card className="mb-4">
            <Card.Header className="bg-white py-3">
              <h5 className="mb-0">Status</h5>
            </Card.Header>
            <Card.Body>
              <Form.Group controlId="status">
                <Form.Label>Customer Status</Form.Label>
                <Form.Select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  isInvalid={!!errors.status}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {errors.status}
                </Form.Control.Feedback>
                <Form.Text className="text-muted">
                  Active customers can access all services. Inactive customers have limited access.
                </Form.Text>
              </Form.Group>
            </Card.Body>
          </Card>

          {/* Actions Card */}
          <Card>
            <Card.Header className="bg-white py-3">
              <h5 className="mb-0">Actions</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <FaSpinner className="me-2 spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <FaSave className="me-2" />
                      {isEdit ? 'Update Customer' : 'Save Customer'}
                    </>
                  )}
                </Button>
                <Button
                  variant="outline-secondary"
                  size="lg"
                  onClick={handleCancel}
                  disabled={loading}
                >
                  <FaTimes className="me-2" /> Cancel
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Form>
  )
}

export default CustomerForm