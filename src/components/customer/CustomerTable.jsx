import React, { useState } from 'react'
import { Table, Form, Button, Badge, Dropdown } from 'react-bootstrap'
import { FaEye, FaEdit, FaTrash, FaEllipsisV, FaCheck, FaTimes } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const CustomerTable = ({
  customers = [],
  loading = false,
  onDelete,
  onStatusChange,
  selectedIds = [],
  onSelectAll,
  onSelectOne,
}) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })

  const handleSort = (key) => {
    let direction = 'asc'
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    setSortConfig({ key, direction })
  }

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return '↕️'
    return sortConfig.direction === 'asc' ? '↑' : '↓'
  }

  const allSelected = customers.length > 0 && selectedIds.length === customers.length
  const someSelected = selectedIds.length > 0 && selectedIds.length < customers.length

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <Badge className="badge-active">Active</Badge>
      case 'inactive':
        return <Badge className="badge-inactive">Inactive</Badge>
      default:
        return <Badge bg="secondary">{status}</Badge>
    }
  }

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Loading customers...</p>
      </div>
    )
  }

  if (customers.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <FaUsers className="text-muted" style={{ fontSize: '4rem' }} />
        </div>
        <h3 className="empty-state-title">No Customers Found</h3>
        <p className="empty-state-text">
          Get started by adding your first customer to the system.
        </p>
        <Link to="/customers/add" className="btn btn-primary">
          <FaUserPlus className="me-2" /> Add Customer
        </Link>
      </div>
    )
  }

  return (
    <div className="table-responsive">
      <Table hover className="customer-table align-middle">
        <thead>
          <tr>
            <th className="text-center" style={{ width: '40px' }}>
              <Form.Check
                type="checkbox"
                checked={allSelected}
                onChange={onSelectAll}
                indeterminate={someSelected}
              />
            </th>
            <th
              style={{ cursor: 'pointer' }}
              onClick={() => handleSort('name')}
            >
              Customer {getSortIcon('name')}
            </th>
            <th
              style={{ cursor: 'pointer' }}
              onClick={() => handleSort('email')}
            >
              Contact {getSortIcon('email')}
            </th>
            <th
              style={{ cursor: 'pointer' }}
              onClick={() => handleSort('status')}
            >
              Status {getSortIcon('status')}
            </th>
            <th
              style={{ cursor: 'pointer' }}
              onClick={() => handleSort('createdAt')}
            >
              Added {getSortIcon('createdAt')}
            </th>
            <th className="text-end" style={{ width: '120px' }}>
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr
              key={customer.id}
              className={selectedIds.includes(customer.id) ? 'table-primary' : ''}
            >
              <td className="text-center">
                <Form.Check
                  type="checkbox"
                  checked={selectedIds.includes(customer.id)}
                  onChange={() => onSelectOne(customer.id)}
                />
              </td>
              <td>
                <div className="d-flex align-items-center">
                  <div
                    className="rounded-circle bg-primary bg-opacity-10 d-flex align-items-center justify-content-center me-3"
                    style={{ width: '40px', height: '40px' }}
                  >
                    <span className="text-primary fw-bold">
                      {customer.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <p className="mb-0 fw-semibold">{customer.name}</p>
                    <small className="text-muted">ID: #{customer.id.toString().padStart(4, '0')}</small>
                  </div>
                </div>
              </td>
              <td>
                <div>
                  <p className="mb-1">
                    <a href={`mailto:${customer.email}`} className="text-decoration-none">
                      {customer.email}
                    </a>
                  </p>
                  <small className="text-muted">{customer.mobile}</small>
                </div>
              </td>
              <td>
                <Dropdown>
                  <Dropdown.Toggle
                    as="div"
                    className="cursor-pointer"
                    style={{ display: 'inline-block' }}
                  >
                    {getStatusBadge(customer.status)}
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item
                      onClick={() => onStatusChange(customer.id, 'active')}
                      active={customer.status === 'active'}
                    >
                      <FaCheck className="text-success me-2" /> Active
                    </Dropdown.Item>
                    <Dropdown.Item
                      onClick={() => onStatusChange(customer.id, 'inactive')}
                      active={customer.status === 'inactive'}
                    >
                      <FaTimes className="text-danger me-2" /> Inactive
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </td>
              <td>
                <span className="text-muted">
                  {new Date(customer.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </td>
              <td>
                <div className="text-end">
                  <Link
                    to={`/customers/view/${customer.id}`}
                    className="btn btn-icon btn-sm btn-light"
                    title="View"
                  >
                    <FaEye className="text-primary" />
                  </Link>
                  <Link
                    to={`/customers/edit/${customer.id}`}
                    className="btn btn-icon btn-sm btn-light"
                    title="Edit"
                  >
                    <FaEdit className="text-warning" />
                  </Link>
                  <Dropdown align="end">
                    <Dropdown.Toggle
                      variant="light"
                      size="sm"
                      className="btn-icon"
                    >
                      <FaEllipsisV />
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item
                        as={Link}
                        to={`/customers/view/${customer.id}`}
                      >
                        <FaEye className="me-2 text-primary" /> View Details
                      </Dropdown.Item>
                      <Dropdown.Item
                        as={Link}
                        to={`/customers/edit/${customer.id}`}
                      >
                        <FaEdit className="me-2 text-warning" /> Edit
                      </Dropdown.Item>
                      <Dropdown.Divider />
                      <Dropdown.Item
                        className="text-danger"
                        onClick={() => onDelete(customer.id)}
                      >
                        <FaTrash className="me-2" /> Delete
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  )
}

export default CustomerTable