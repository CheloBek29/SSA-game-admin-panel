
import React, { useState, useRef } from 'react';
import useDraggable from '../hooks/useDraggable';

interface WindowProps {
  title: string;
  children: React.ReactNode;
  onClose?: () => void;
}

const Window: React.FC<WindowProps> = ({ title, children, onClose }) => {
  const windowRef = useRef<HTMLDivElement>(null);
  useDraggable(windowRef);

  return (
    <div
      ref={windowRef}
      className="win95-border bg-[#c0c0c0] w-full max-w-2xl text-2xl shadow-lg fixed"
      style={{ top: '20%', left: '50%', transform: 'translateX(-50%)' }}
    >
      <div className="win95-title-bar h-8 flex items-center justify-between pl-2 pr-1 cursor-move">
        <h2 className="text-white font-bold text-lg select-none">{title}</h2>
        {onClose && (
          <button onClick={onClose} className="win95-button win95-border w-6 h-6 bg-[#c0c0c0] font-bold text-lg">
            X
          </button>
        )}
      </div>
      <div className="p-1">{children}</div>
    </div>
  );
};

export default Window;
