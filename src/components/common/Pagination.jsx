import React from 'react'
import { Pagination as BsPagination } from 'react-bootstrap'
import { FaChevronLeft, FaChevronRight, FaAngleDoubleLeft, FaAngleDoubleRight } from 'react-icons/fa'

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  pageSize,
  onPageSizeChange,
  pageSizeOptions = [10, 25, 50, 100],
  showInfo = true,
}) => {
  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = []
    const maxVisiblePages = 5

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total is less than max visible
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      // Always show first page
      pages.push(1)

      // Calculate start and end of visible range
      let start = Math.max(2, currentPage - 1)
      let end = Math.min(totalPages - 1, currentPage + 1)

      // Adjust if at start or end
      if (currentPage <= 2) {
        end = 4
      } else if (currentPage >= totalPages - 1) {
        start = totalPages - 3
      }

      // Add ellipsis if needed before middle pages
      if (start > 2) {
        pages.push('ellipsis-start')
      }

      // Add middle pages
      for (let i = start; i <= end; i++) {
        pages.push(i)
      }

      // Add ellipsis if needed after middle pages
      if (end < totalPages - 1) {
        pages.push('ellipsis-end')
      }

      // Always show last page
      pages.push(totalPages)
    }

    return pages
  }

  // Calculate showing info
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1
  const endItem = Math.min(currentPage * pageSize, totalItems)

  // Don't render if only one page
  if (totalPages <= 1 && !showInfo) {
    return null
  }

  return (
    <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
      {/* Info */}
      {showInfo && (
        <div className="text-muted small">
          Showing <strong>{startItem}</strong> to <strong>{endItem}</strong> of{' '}
          <strong>{totalItems}</strong> entries
        </div>
      )}

      <div className="d-flex align-items-center gap-3">
        {/* Page Size Selector */}
        {onPageSizeChange && (
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted small">Show:</span>
            <select
              className="form-select form-select-sm"
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              style={{ width: '70px' }}
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <BsPagination size="sm">
            {/* First Page */}
            <BsPagination.First
              onClick={() => onPageChange(1)}
              disabled={currentPage === 1}
            >
              <FaAngleDoubleLeft />
            </BsPagination.First>

            {/* Previous Page */}
            <BsPagination.Prev
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <FaChevronLeft />
            </BsPagination.Prev>

            {/* Page Numbers */}
            {getPageNumbers().map((page, index) => (
              page === 'ellipsis-start' || page === 'ellipsis-end' ? (
                <BsPagination.Ellipsis key={page} disabled />
              ) : (
                <BsPagination.Item
                  key={page}
                  active={page === currentPage}
                  onClick={() => onPageChange(page)}
                >
                  {page}
                </BsPagination.Item>
              )
            ))}

            {/* Next Page */}
            <BsPagination.Next
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              <FaChevronRight />
            </BsPagination.Next>

            {/* Last Page */}
            <BsPagination.Last
              onClick={() => onPageChange(totalPages)}
              disabled={currentPage === totalPages}
            >
              <FaAngleDoubleRight />
            </BsPagination.Last>
          </BsPagination>
        )}
      </div>
    </div>
  )
}

export default Pagination