import React from 'react';

interface VitApLogoProps {
  className?: string;
  size?: number;
}

export const VitApLogo: React.FC<VitApLogoProps> = ({ className = "h-9 w-auto", size = 36 }) => {
  return (
    <div className={`inline-flex items-center justify-center shrink-0 ${className}`}>
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 200 200" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-sm"
      >
        {/* Outer Ring */}
        <circle cx="100" cy="100" r="94" fill="#800000" stroke="#FFFFFF" strokeWidth="4" />
        <circle cx="100" cy="100" r="86" fill="none" stroke="#FFFFFF" strokeWidth="2" />
        
        {/* Text Arc Background */}
        <circle cx="100" cy="100" r="76" fill="#FFFFFF" />

        {/* VIT Bold Acronym */}
        <text 
          x="100" 
          y="72" 
          textAnchor="middle" 
          fill="#800000" 
          fontFamily="serif, Times New Roman, Georgia" 
          fontWeight="900" 
          fontSize="42" 
          letterSpacing="4"
        >
          VIT
        </text>

        {/* Central Temple / Gopuram Architectural Silhouette */}
        <path 
          d="M 92 84 L 100 78 L 108 84 L 106 94 L 94 94 Z" 
          fill="#800000" 
        />
        <path 
          d="M 88 95 L 112 95 L 110 110 L 90 110 Z" 
          fill="#800000" 
        />
        <path 
          d="M 82 112 L 118 112 L 122 135 L 78 135 Z" 
          fill="#800000" 
        />

        {/* Outer Text Banner Ring (Upper & Lower) */}
        <path id="textArcUpper" d="M 28,100 A 72,72 0 1,1 172,100" fill="none" />
        <text fill="#800000" fontSize="11" fontWeight="800" fontFamily="sans-serif">
          <textPath href="#textArcUpper" startOffset="50%" textAnchor="middle">
            VELLORE INSTITUTE OF TECHNOLOGY
          </textPath>
        </text>

        {/* Ribbon Base */}
        <path 
          d="M 30 152 Q 100 178 170 152 L 160 172 Q 100 192 40 172 Z" 
          fill="#800000" 
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />
        <text 
          x="100" 
          y="166" 
          textAnchor="middle" 
          fill="#FFFFFF" 
          fontFamily="sans-serif" 
          fontWeight="bold" 
          fontSize="10"
        >
          VIT-AP UNIVERSITY
        </text>
      </svg>
    </div>
  );
};
