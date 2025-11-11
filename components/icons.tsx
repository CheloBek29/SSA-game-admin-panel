
import React from 'react';

export const PowerIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" strokeWidth="2" stroke="black">
    <rect x="20" y="8" width="24" height="48" fill="#c0c0c0" stroke="black" />
    <path d="M28,20 l8,8 l-8,8 l8,8" stroke="yellow" strokeWidth="4" />
  </svg>
);

export const SecurityIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" strokeWidth="2" stroke="black">
    <path d="M32 6 L6 18 L6 38 C6 52 32 60 32 60 C32 60 58 52 58 38 L58 18 Z" fill="yellow" stroke="black" />
    <circle cx="32" cy="32" r="8" fill="white" />
    <path d="M32 28 L32 36" />
    <circle cx="32" cy="40" r="2" fill="black" stroke="none" />
  </svg>
);

export const LogisticsIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" strokeWidth="2" stroke="black">
    <rect x="8" y="16" width="48" height="36" fill="#c0c0c0" stroke="black" />
    <rect x="4" y="44" width="56" height="8" fill="#808080" stroke="black"/>
    <circle cx="18" cy="48" r="6" fill="black" />
    <circle cx="46" cy="48" r="6" fill="black" />
    <path d="M8 32 L24 16" />
    <path d="M56 32 L40 16" />
  </svg>
);

export const ClimateIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" strokeWidth="2" stroke="black">
    <circle cx="32" cy="32" r="24" fill="#c0c0c0" stroke="black" />
    <path d="M32 8 v8 m0 32 v8 M56 32 h-8 M8 32 h8" stroke="blue" strokeWidth="3" />
    <path d="M48 16 l-6 6 M22 42 l-6 6 M48 48 l-6-6 M22 22 l-6-6" stroke="red" strokeWidth="3" />
    <circle cx="32" cy="32" r="6" fill="white" />
  </svg>
);

export const AchievementIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="yellow" stroke="black" strokeWidth="2">
        <path d="M32 2 L40 22 L62 22 L46 36 L52 58 L32 46 L12 58 L18 36 L2 22 L24 22 Z" />
    </svg>
);


export const InfoIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" stroke="blue" strokeWidth="3" fill="white">
        <circle cx="16" cy="16" r="14" />
        <text x="13" y="24" fontSize="24" fill="blue" fontFamily="serif" fontWeight="bold">i</text>
    </svg>
);

export const WarningIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="yellow" stroke="black" strokeWidth="2">
        <path d="M16 2 L2 28 L30 28 Z" />
        <text x="14" y="24" fontSize="24" fill="black" fontWeight="bold">!</text>
    </svg>
);

export const SuccessIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="green" stroke="white" strokeWidth="2">
    <circle cx="16" cy="16" r="14" />
    <path d="M9 16 l6 6 l10 -12" stroke="white" strokeWidth="4" fill="none" />
  </svg>
);

export const ErrorIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="red" stroke="white" strokeWidth="2">
    <circle cx="16" cy="16" r="14" />
    <path d="M10 10 L22 22 M10 22 L22 10" stroke="white" strokeWidth="4" />
  </svg>
);
