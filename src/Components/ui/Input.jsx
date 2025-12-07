import React from "react";

export function Input({ value, onChange, placeholder, className = "" }) {
  return <input value={value} onChange={onChange} placeholder={placeholder} className={`border p-2 rounded w-full ${className}`} />;
}

export function Textarea({ value, onChange, placeholder, className = "" }) {
  return <textarea value={value} onChange={onChange} placeholder={placeholder} className={`border p-2 rounded w-full min-h-[150px] ${className}`} />;
}
