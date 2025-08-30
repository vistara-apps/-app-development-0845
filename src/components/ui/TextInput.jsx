import React from 'react'
import { cn } from '../../utils/cn'

export const TextInput = ({ 
  label, 
  icon: Icon, 
  error, 
  className,
  variant = 'default',
  ...props 
}) => {
  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && variant === 'withIcon' && (
          <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        )}
        <input
          className={cn(
            'block w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary',
            Icon && variant === 'withIcon' && 'pl-10',
            error && 'border-red-300 focus:border-red-500 focus:ring-red-500'
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}