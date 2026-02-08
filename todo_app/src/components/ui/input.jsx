// frontend/src/components/ui/input.jsx
import React from 'react';

export default function Input({ 
  id, 
  name, 
  type = "text", 
  placeholder, 
  value, 
  onChange, 
  className = "",
  required = false,
  error = null
}) {
  return (
    <div className="space-y-2">
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className} ${
          error ? 'border-red-500' : ''
        }`}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}