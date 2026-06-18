import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Card, Button } from 'react-bootstrap'
import { FaArrowLeft, FaUserPlus } from 'react-icons/fa'
import CustomerForm from '../components/customer/CustomerForm'

const AddCustomer = () => {
  const navigate = useNavigate()

  const handleSuccess = () => {
    // Navigate to customer list after successful creation
    navigate('/customers')
  }

  return (
    <div className="add-customer fade-in">
      {/* Header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4">
        <div>
          <h4 className="mb-1">
            <FaUserPlus className="me-2" />
            Add New Customer
          </h4>
          <p className="text-muted mb-0">Create a new customer record</p>
        </div>
        <Button
          as={Link}
          to="/customers"
          variant="outline-secondary"
          className="mt-3 mt-md-0 d-flex align-items-center gap-2"
        >
          <FaArrowLeft /> Back to List
        </Button>
      </div>

      {/* Form Card */}
      <Card>
        <Card.Body className="p-4">
          <CustomerForm onSuccess={handleSuccess} />
        </Card.Body>
      </Card>
    </div>
  )
}

export default AddCustomer