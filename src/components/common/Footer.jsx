import React from 'react'
import { Link } from 'react-router-dom'
import { FaHeart } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer bg-white border-top py-3 mt-auto">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="mb-0 text-muted small">
              &copy; {currentYear} ReactCMS. All rights reserved.
            </p>
          </div>
          <div className="col-md-6">
            <div className="d-flex justify-content-md-end align-items-center gap-3">
              <Link to="/about" className="text-muted text-decoration-none small">
                About
              </Link>
              <Link to="/privacy" className="text-muted text-decoration-none small">
                Privacy
              </Link>
              <Link to="/terms" className="text-muted text-decoration-none small">
                Terms
              </Link>
              <span className="text-muted small d-flex align-items-center">
                Made with <FaHeart className="mx-1 text-danger" style={{ fontSize: '0.75rem' }} /> by ReactCMS Team
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer