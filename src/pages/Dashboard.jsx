import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card, Row, Col, Button, Table, Badge } from 'react-bootstrap'
import {
  FaUsers,
  FaUserCheck,
  FaUserTimes,
  FaUserPlus,
  FaEye,
  FaArrowRight,
} from 'react-icons/fa'
import { useAuth } from '../contexts/AuthContext'
import customerService from '../services/customerService'
import LoadingSpinner from '../components/common/LoadingSpinner'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    total: 8,
    active: 5,
    inactive: 3,
    recent: 2,
  })
  const [recentCustomers, setRecentCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      setError(null)

      const statsResponse = await customerService.getCustomerStats()
      if (statsResponse.success) {
        setStats(statsResponse.data.stats)
      }

      const customersResponse = await customerService.getCustomers({
        page: 1,
        limit: 5,
      })
      if (customersResponse.success) {
        setRecentCustomers(customersResponse.data.customers)
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err)
      setError(err.message || 'Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
        <LoadingSpinner size="lg" text="Loading dashboard..." />
      </div>
    )
  }

  return (
    <div className="dashboard fade-in">
      {error && (
        <div className="alert alert-warning alert-dismissible fade show mb-4" role="alert">
          <strong>Note:</strong> {error}. Showing default data.
          <button type="button" className="btn-close" onClick={() => setError(null)}></button>
        </div>
      )}

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="mb-1">
            {getGreeting()}, {user?.name?.split(' ')[0] || 'Admin'}!
          </h4>
          <p className="text-muted mb-0">Here&apos;s what&apos;s happening with your customers today.</p>
        </div>
        <Button
          as={Link}
          to="/customers/add"
          variant="primary"
          className="d-none d-md-flex align-items-center gap-2"
        >
          <FaUserPlus /> Add Customer
        </Button>
      </div>

      <Row className="g-4 mb-4">
        <Col sm={6} xl={3}>
          <Card className="stats-card primary h-100">
            <div className="icon">
              <FaUsers />
            </div>
            <h3>{stats.total}</h3>
            <p>Total Customers</p>
            <div className="trend up">
              <FaArrowRight /> +12% this month
            </div>
          </Card>
        </Col>
        <Col sm={6} xl={3}>
          <Card className="stats-card success h-100">
            <div className="icon">
              <FaUserCheck />
            </div>
            <h3>{stats.active}</h3>
            <p>Active Customers</p>
            <div className="trend up">
              <FaArrowRight /> +8% this month
            </div>
          </Card>
        </Col>
        <Col sm={6} xl={3}>
          <Card className="stats-card danger h-100">
            <div className="icon">
              <FaUserTimes />
            </div>
            <h3>{stats.inactive}</h3>
            <p>Inactive Customers</p>
            <div className="trend down">
              <FaArrowRight /> -5% this month
            </div>
          </Card>
        </Col>
        <Col sm={6} xl={3}>
          <Card className="stats-card warning h-100">
            <div className="icon">
              <FaUserPlus />
            </div>
            <h3>{stats.recent}</h3>
            <p>New This Week</p>
            <div className="trend up">
              <FaArrowRight /> +15% this week
            </div>
          </Card>
        </Col>
      </Row>

      <Card>
        <Card.Header className="d-flex justify-content-between align-items-center bg-white py-3">
          <h5 className="mb-0">Recent Customers</h5>
          <Button
            as={Link}
            to="/customers"
            variant="outline-primary"
            size="sm"
            className="d-flex align-items-center gap-2"
          >
            View All <FaArrowRight />
          </Button>
        </Card.Header>
        <Card.Body className="p-0">
          {recentCustomers.length > 0 ? (
            <Table responsive hover className="mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="border-0">Name</th>
                  <th className="border-0">Email</th>
                  <th className="border-0">Mobile</th>
                  <th className="border-0">Status</th>
                  <th className="border-0 text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <div
                          className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3"
                          style={{ width: '36px', height: '36px', fontSize: '14px', fontWeight: 600 }}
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
                    <td className="text-end">
                      <Button
                        as={Link}
                        to={`/customers/view/${customer.id}`}
                        variant="light"
                        size="sm"
                        className="btn-icon"
                        title="View"
                      >
                        <FaEye />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <div className="text-center py-5">
              <div className="mb-3">
                <FaUsers className="text-muted" style={{ fontSize: '3rem', opacity: 0.3 }} />
              </div>
              <h6 className="text-muted">No customers found</h6>
              <p className="text-muted small mb-3">Get started by adding your first customer</p>
              <Button as={Link} to="/customers/add" variant="primary" size="sm">
                <FaUserPlus className="me-2" /> Add Customer
              </Button>
            </div>
          )}
        </Card.Body>
      </Card>
    </div>
  )
}

export default Dashboard