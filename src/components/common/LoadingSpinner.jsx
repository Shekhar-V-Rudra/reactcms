import React from 'react'
import { Spinner } from 'react-bootstrap'

const LoadingSpinner = ({ 
  size = 'md', 
  variant = 'primary', 
  text = '', 
  fullScreen = false,
  className = '' 
}) => {
  const sizeMap = {
    sm: { spinner: '', text: 'small' },
    md: { spinner: '', text: '' },
    lg: { spinner: '', text: 'lead' },
    xl: { spinner: '', text: 'display-6' },
  }

  const spinnerContent = (
    <div className={`text-center ${className}`}>
      <Spinner
        animation="border"
        variant={variant}
        role="status"
        style={{
          width: size === 'xl' ? '4rem' : size === 'lg' ? '3rem' : size === 'sm' ? '1rem' : '2rem',
          height: size === 'xl' ? '4rem' : size === 'lg' ? '3rem' : size === 'sm' ? '1rem' : '2rem',
        }}
      >
        <span className="visually-hidden">Loading...</span>
      </Spinner>
      {text && (
        <div className={`mt-3 text-${variant} ${sizeMap[size]?.text || ''}`}>
          {text}
        </div>
      )}
    </div>
  )

  if (fullScreen) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{
          minHeight: '100vh',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          zIndex: 9999,
        }}
      >
        {spinnerContent}
      </div>
    )
  }

  return spinnerContent
}

// Page loader component
export const PageLoader = () => (
  <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
    <LoadingSpinner size="lg" text="Loading..." />
  </div>
)

// Inline loader component
export const InlineLoader = ({ size = 'sm' }) => (
  <LoadingSpinner size={size} className="d-inline-block" />
)

// Overlay loader component
export const OverlayLoader = ({ text = 'Processing...' }) => (
  <div
    className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
    style={{
      backgroundColor: 'rgba(255, 255, 255, 0.8)',
      zIndex: 1000,
      borderRadius: 'inherit',
    }}
  >
    <LoadingSpinner size="md" text={text} />
  </div>
)

// Skeleton loader for cards
export const CardSkeleton = ({ count = 1 }) => (
  <>
    {Array.from({ length: count }).map((_, index) => (
      <div key={index} className="card" aria-hidden="true">
        <div className="card-body">
          <div className="placeholder-glow">
            <span className="placeholder col-7"></span>
            <span className="placeholder col-4"></span>
            <span className="placeholder col-4"></span>
            <span className="placeholder col-6"></span>
            <span className="placeholder col-8"></span>
          </div>
        </div>
      </div>
    ))}
  </>
)

// Table skeleton loader
export const TableSkeleton = ({ rows = 5, columns = 6 }) => (
  <div className="table-responsive">
    <table className="table">
      <thead>
        <tr>
          {Array.from({ length: columns }).map((_, index) => (
            <th key={index}>
              <span className="placeholder col-8"></span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <tr key={rowIndex}>
            {Array.from({ length: columns }).map((_, colIndex) => (
              <td key={colIndex}>
                <span className={`placeholder col-${Math.floor(Math.random() * 4) + 6}`}></span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)

export default LoadingSpinner