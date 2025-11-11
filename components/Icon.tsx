
import React from 'react';

interface IconProps {
  label: string;
  children: React.ReactNode;
  onClick: () => void;
}

const Icon: React.FC<IconProps> = ({ label, children, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="flex flex-col items-center justify-center text-center p-2 cursor-pointer hover:bg-blue-200 hover:bg-opacity-50"
    >
      <div className="w-16 h-16 mb-2 flex items-center justify-center">
        {children}
      </div>
      <span className="text-lg select-none">{label}</span>
    </div>
  );
};

export default Icon;
