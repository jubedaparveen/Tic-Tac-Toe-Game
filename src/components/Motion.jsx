import { ReactNode } from 'react';


export function Motion({ children, className }) {
  return (
    <span
      className={`inline-block ${className ?? ''}`}
      style={{
        animation: 'popIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
      }}
    >
      {children}
    </span>
  );
}
