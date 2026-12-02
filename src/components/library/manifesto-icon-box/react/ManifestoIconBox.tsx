import React from 'react';

export interface ManifestoIconBoxProps {
  size?: number;
  className?: string;
}

export const ManifestoIconBox: React.FC<ManifestoIconBoxProps> = ({
  size = 40,
  className = '',
}) => {
  return (
    <div
      style={{ width: `${size}px`, height: `${size}px` }}
      className={`rounded-xl bg-pistachio flex items-center justify-center shadow-sm ${className}`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 200 200"
        style={{ width: `${size * 0.6}px`, height: `${size * 0.6}px` }}
        aria-hidden="true"
      >
        <g stroke="#111111" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none" transform="translate(41, 56)">
          <polyline points="40,24 14,46 40,68" />
          <line x1="53" y1="72" x2="69" y2="20" />
          <polyline points="82,24 108,46 82,68" />
        </g>
      </svg>
    </div>
  );
};
