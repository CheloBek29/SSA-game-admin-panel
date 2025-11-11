import React from 'react';

interface ModalProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ title, children, icon, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-25 flex items-center justify-center z-50 p-4">
      <div className="win95-border bg-[#c0c0c0] w-full max-w-lg text-2xl shadow-2xl">
        <div className="win95-title-bar h-8 flex items-center justify-between pl-2 pr-1">
          <h2 className="text-white font-bold text-lg select-none">{title}</h2>
          <button onClick={onClose} className="win95-button win95-border w-6 h-6 bg-[#c0c0c0] font-bold text-lg leading-none">
            x
          </button>
        </div>
        <div className="p-6 flex gap-4">
          {icon && <div className="w-12 h-12 flex-shrink-0">{icon}</div>}
          <div className="flex-grow">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Modal;