import React, { useEffect } from 'react'
import { createPortal } from 'react-dom'

/**
 * Modal Component
 * 
 * Universal modal component for the ChillFlowers application
 * 
 * Features:
 * - Semi-transparent backdrop overlay with blur
 * - Centered modal content (vertically and horizontally)
 * - Close button (X) in header
 * - Close on backdrop click
 * - Close on Escape key
 * - Responsive design (max-width, max-height)
 * - Renders in React Portal (prevents z-index issues)
 * - Smooth animations
 * 
 * Props:
 * - isOpen: boolean - controls modal visibility
 * - onClose: function - callback when modal should close
 * - title: string - modal title (with optional emoji)
 * - description: string - optional description text below title
 * - children: ReactNode - modal content
 * - maxWidth: string - max width class (default: 'max-w-2xl')
 * - maxHeight: string - max height class (default: 'max-h-[90vh]')
 * - showCloseButton: boolean - show close button (default: true)
 * - closeOnBackdrop: boolean - close on backdrop click (default: true)
 * - footer: ReactNode - optional footer content
 * 
 * Usage:
 * <Modal isOpen={isOpen} onClose={handleClose} title="🎮 Game Title" description="Game description">
 *   <div>Modal content here</div>
 * </Modal>
 */
function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  maxWidth = 'max-w-2xl',
  maxHeight = 'max-h-[90vh]',
  showCloseButton = true,
  closeOnBackdrop = true,
  footer = null,
  ariaLabel,
}) {
  // Close modal on Escape key
  useEffect(() => {
    if (!isOpen) return

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)
    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={closeOnBackdrop ? onClose : undefined} // Close on backdrop click
      role="dialog"
      aria-modal="true"
      aria-label={ariaLabel || title}
    >
      {/* Modal Content */}
      <div
        className={`relative bg-gray-900 rounded-lg ${maxWidth} w-full mx-4 ${maxHeight} overflow-hidden flex flex-col shadow-2xl`}
        onClick={(e) => e.stopPropagation()} // Prevent close on content click
      >
        {/* Modal Header */}
        {(title || description) && (
          <div className="relative p-6 border-b border-gray-700 flex-shrink-0">
            {showCloseButton && (
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors duration-200 p-2 rounded-full hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-gray-900"
                aria-label="Close modal"
                type="button"
              >
                <span className="text-2xl leading-none">×</span>
              </button>
            )}
            
            {title && (
              <h2 className="text-3xl font-bold text-white mb-2 pr-10">
                {title}
              </h2>
            )}
            
            {description && (
              <p className="text-gray-400 text-sm">
                {description}
              </p>
            )}
          </div>
        )}

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>

        {/* Modal Footer */}
        {footer !== null && (
          <div className="p-6 border-t border-gray-700 flex-shrink-0">
            {footer}
          </div>
        )}
      </div>
    </div>
  )

  // Render in portal to avoid z-index issues
  return createPortal(modalContent, document.body)
}

export default Modal

