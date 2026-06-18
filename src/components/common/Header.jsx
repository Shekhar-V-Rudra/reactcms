import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaBars, FaSearch, FaBell, FaUser, FaCog, FaSignOutAlt } from 'react-icons/fa'
import { useAuth } from '../../contexts/AuthContext'

const Header = ({ onToggleSidebar, onToggleMobileSidebar, sidebarCollapsed }) => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  // Mock notifications
  const notifications = [
    {
      id: 1,
      title: 'New customer added',
      message: 'John Doe has been added as a new customer',
      time: '5 minutes ago',
      type: 'success',
      read: false,
    },
    {
      id: 2,
      title: 'Customer updated',
      message: 'Jane Smith\'s information has been updated',
      time: '1 hour ago',
      type: 'info',
      read: false,
    },
    {
      id: 3,
      title: 'Welcome to ReactCMS',
      message: 'Thank you for using our customer management system',
      time: '1 day ago',
      type: 'welcome',
      read: true,
    },
  ]

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <header className="header">
      <div className="header-left">
        {/* Mobile Menu Toggle */}
        <button
          className="toggle-btn d-lg-none"
          onClick={onToggleMobileSidebar}
          title="Toggle Menu"
        >
          <FaBars />
        </button>

        {/* Desktop Sidebar Toggle */}
        <button
          className="toggle-btn d-none d-lg-flex"
          onClick={onToggleSidebar}
          title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          <FaBars />
        </button>

        {/* Breadcrumb */}
        <nav aria-label="breadcrumb" className="d-none d-md-block">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/">Home</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              Dashboard
            </li>
          </ol>
        </nav>
      </div>

      <div className="header-right">
        {/* Search */}
        <div className="search-bar d-none d-md-block">
          <FaSearch className="search-icon" />
          <input
            type="text"
            className="form-control"
            placeholder="Search..."
          />
        </div>

        {/* Notifications */}
        <div className="dropdown">
          <button
            className="header-icon position-relative"
            onClick={() => setShowNotifications(!showNotifications)}
            data-bs-toggle="dropdown"
            aria-expanded={showNotifications}
          >
            <FaBell />
            {unreadCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {unreadCount > 9 ? '9+' : unreadCount}
                <span className="visually-hidden">unread notifications</span>
              </span>
            )}
          </button>
          <ul className={`dropdown-menu dropdown-menu-end notification-dropdown ${showNotifications ? 'show' : ''}`}>
            <li className="dropdown-header d-flex justify-content-between align-items-center">
              <span>Notifications</span>
              <span className="badge bg-primary">{unreadCount} new</span>
            </li>
            <li><hr className="dropdown-divider" /></li>
            <div className="notification-list" style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {notifications.length > 0 ? (
                notifications.map((notification) => (
                  <li key={notification.id}>
                    <a
                      className={`dropdown-item notification-item ${!notification.read ? 'bg-light' : ''}`}
                      href="#"
                      onClick={(e) => e.preventDefault()}
                    >
                      <div className="d-flex align-items-start">
                        <div className="flex-shrink-0">
                          <div className={`notification-icon bg-${notification.type === 'success' ? 'success' : notification.type === 'info' ? 'info' : 'primary'} bg-opacity-10 rounded-circle p-2`}>
                            <FaBell className={`text-${notification.type === 'success' ? 'success' : notification.type === 'info' ? 'info' : 'primary'}`} />
                          </div>
                        </div>
                        <div className="flex-grow-1 ms-3">
                          <p className="mb-1 fw-semibold">{notification.title}</p>
                          <p className="mb-0 text-muted small">{notification.message}</p>
                          <p className="mb-0 text-muted" style={{ fontSize: '0.75rem' }}>{notification.time}</p>
                        </div>
                      </div>
                    </a>
                  </li>
                ))
              ) : (
                <li>
                  <div className="text-center py-4 text-muted">
                    <FaBell className="mb-2" style={{ fontSize: '2rem', opacity: 0.5 }} />
                    <p className="mb-0">No notifications</p>
                  </div>
                </li>
              )}
            </div>
            <li><hr className="dropdown-divider" /></li>
            <li>
              <a className="dropdown-item text-center" href="#" onClick={(e) => e.preventDefault()}>
                View all notifications
              </a>
            </li>
          </ul>
        </div>

        {/* User Menu */}
        <div className="dropdown">
          <button
            className="user-profile dropdown-toggle"
            onClick={() => setShowUserMenu(!showUserMenu)}
            data-bs-toggle="dropdown"
            aria-expanded={showUserMenu}
          >
            <div className="user-avatar">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="rounded-circle"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                user?.name?.charAt(0).toUpperCase() || 'A'
              )}
            </div>
            <div className="user-info d-none d-md-flex">
              <span className="user-name">{user?.name || 'Admin User'}</span>
              <span className="user-role">{user?.role || 'Administrator'}</span>
            </div>
          </button>
          <ul className={`dropdown-menu dropdown-menu-end ${showUserMenu ? 'show' : ''}`}>
            <li className="dropdown-header">
              <div className="d-flex align-items-center">
                <div className="user-avatar me-3" style={{ width: '48px', height: '48px' }}>
                  {user?.name?.charAt(0).toUpperCase() || 'A'}
                </div>
                <div>
                  <p className="mb-0 fw-semibold">{user?.name || 'Admin User'}</p>
                  <p className="mb-0 text-muted small">{user?.email || 'admin@example.com'}</p>
                </div>
              </div>
            </li>
            <li><hr className="dropdown-divider" /></li>
            <li>
              <Link className="dropdown-item" to="/profile">
                <FaUser className="me-2" /> Profile
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/settings">
                <FaCog className="me-2" /> Settings
              </Link>
            </li>
            <li><hr className="dropdown-divider" /></li>
            <li>
              <button className="dropdown-item text-danger" onClick={handleLogout}>
                <FaSignOutAlt className="me-2" /> Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}

export default Header