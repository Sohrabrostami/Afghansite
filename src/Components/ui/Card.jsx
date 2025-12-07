import React from "react";

export function Card({ children, className = "" }) {
  return <div className={`p-4 shadow-md rounded-2xl bg-white ${className}`}>{children}</div>;
}

export function CardContent({ children, className = "" }) {
  return <div className={`space-y-4 ${className}`}>{children}</div>;
}
