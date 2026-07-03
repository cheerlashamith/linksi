import React, { useEffect } from 'react';
import { X, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  showBackButton?: boolean;
}

export function Modal({ isOpen, onClose, children, title, size = 'lg', showBackButton = false }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
    full: 'max-w-[90vw]'
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="glossy-modal-overlay fixed inset-0 z-50"
          />
          
          {/* Modal */}
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.2 }}
                className={`glossy-modal relative w-full ${sizeClasses[size]}`}
              >
                {/* Header */}
                {title && (
                  <div className="flex items-center justify-between px-6 py-4 border-b border-[rgb(var(--color-border))]">
                    <h2 className="text-lg font-semibold text-[rgb(var(--color-text-primary))]">
                      {title}
                    </h2>
                    <div className="flex items-center">
                      {showBackButton && (
                        <button
                          onClick={onClose}
                          className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                        >
                          <ArrowLeft className="w-5 h-5 text-[rgb(var(--color-text-secondary))]" />
                        </button>
                      )}
                      <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-[rgb(var(--color-border-subtle))] transition-colors"
                      >
                        <X className="w-5 h-5 text-[rgb(var(--color-text-secondary))]" />
                      </button>
                    </div>
                  </div>
                )}
                
                {/* Content */}
                <div className="px-6 py-6">
                  {children}
                </div>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}