import React from 'react'
import { NavLink, Link } from 'react-router-dom'
import {
  FaTachometerAlt,
  FaUsers,
  FaUserPlus,
  FaCog,
  FaSignOutAlt,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa'
import { useAuth } from '../../contexts/AuthContext'

const Sidebar = ({ collapsed, mobileOpen, onCloseMobile }) => {
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
  }

  const menuItems = [
    {
      path: '/dashboard',
      name: 'Dashboard',
      icon: <FaTachometerAlt />,
    },
    {
      path: '/customers',
      name: 'Customers',
      icon: <FaUsers />,
    },
    {
      path: '/customers/add',
      name: 'Add Customer',
      icon: <FaUserPlus />,
    },
  ]

  const bottomMenuItems = [
    {
      path: '/settings',
      name: 'Settings',
      icon: <FaCog />,
    },
  ]

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className={`sidebar d-none d-lg-block ${collapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <Link to="/" className="sidebar-brand">
            {!collapsed ? (
              <>
                React<span>CMS</span>
              </>
            ) : (
              <span>R</span>
            )}
          </Link>
        </div>

        <nav className="sidebar-nav">
          <ul className="sidebar-menu">
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path} className={({ isActive }) => (isActive ? 'active' : '')}>
                  <span className="icon">{item.icon}</span>
                  <span className="menu-text">{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <ul className="sidebar-menu" style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px' }}>
            {bottomMenuItems.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path} className={({ isActive }) => (isActive ? 'active' : '')}>
                  <span className="icon">{item.icon}</span>
                  <span className="menu-text">{item.name}</span>
                </NavLink>
              </li>
            ))}
            <li>
              <button onClick={handleLogout} className="btn btn-link" style={{ textDecoration: 'none', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', padding: '12px 20px', width: '100%' }}>
                <span className="icon"><FaSignOutAlt /></span>
                <span className="menu-text">Logout</span>
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Mobile Sidebar */}
      <aside className={`sidebar d-lg-none ${mobileOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <Link to="/" className="sidebar-brand" onClick={onCloseMobile}>
            React<span>CMS</span>
          </Link>
          <button
            className="btn btn-link text-white ms-auto"
            onClick={onCloseMobile}
          >
            <FaChevronLeft />
          </button>
        </div>

        <nav className="sidebar-nav">
          <ul className="sidebar-menu">
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                  onClick={onCloseMobile}
                >
                  <span className="icon">{item.icon}</span>
                  <span className="menu-text">{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <ul className="sidebar-menu" style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px' }}>
            {bottomMenuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                  onClick={onCloseMobile}
                >
                  <span className="icon">{item.icon}</span>
                  <span className="menu-text">{item.name}</span>
                </NavLink>
              </li>
            ))}
            <li>
              <button
                onClick={handleLogout}
                className="btn btn-link"
                style={{
                  textDecoration: 'none',
                  color: 'rgba(255,255,255,0.7)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '12px 20px',
                  width: '100%',
                }}
              >
                <span className="icon"><FaSignOutAlt /></span>
                <span className="menu-text">Logout</span>
              </button>
            </li>
          </ul>
        </nav>
      </aside>
    </>
  )
}

export default Sidebar