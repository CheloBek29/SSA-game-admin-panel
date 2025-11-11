
import React, { useEffect, useState, useRef } from 'react';

const useDraggable = (el: React.RefObject<HTMLElement>) => {
  const [isDragging, setIsDragging] = useState(false);
  const positionRef = useRef({ x: 0, y: 0 });
  const offsetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const element = el.current;
    if (!element) return;

    const handleMouseDown = (e: MouseEvent) => {
      // Check if the mousedown is on the title bar
      const target = e.target as HTMLElement;
      if (!target.classList.contains('win95-title-bar')) {
        return;
      }
      
      e.preventDefault();
      setIsDragging(true);
      const rect = element.getBoundingClientRect();
      positionRef.current = { x: rect.left, y: rect.top };
      offsetRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      e.preventDefault();
      const newX = e.clientX - offsetRef.current.x;
      const newY = e.clientY - offsetRef.current.y;
      element.style.left = `${newX}px`;
      element.style.top = `${newY}px`;
      element.style.transform = 'none'; // remove initial transform
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    element.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    
    return () => {
      element.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [el, isDragging]);
};

export default useDraggable;
