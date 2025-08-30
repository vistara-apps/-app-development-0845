import React from 'react'
import { cn } from '../../utils/cn'

export const DashboardCard = ({ 
  title, 
  subtitle, 
  children, 
  className,
  variant = 'default'
}) => {
  return (
    <div className={cn(
      'bg-surface rounded-lg shadow-card p-6',
      variant === 'compact' && 'p-4',
      className
    )}>
      {(title || subtitle) && (
        <div className="mb-4">
          {title && (
            <h3 className="text-heading font-semibold text-gray-900">{title}</h3>
          )}
          {subtitle && (
            <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
          )}
        </div>
      )}
      {children}
    </div>
  )
}