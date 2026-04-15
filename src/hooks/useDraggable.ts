import { useState } from 'react';

export function useDraggable(elementId: string, initialPosition: { x: number, y: number }) {
  const [position, setPosition] = useState(() => {
    const saved = localStorage.getItem('floating_elements_position');
    return saved ? (JSON.parse(saved)[elementId] || initialPosition) : initialPosition;
  });

  const handleDragEnd = (_: any, info: { offset: { x: number, y: number } }) => {
    const newPosition = {
      x: position.x + info.offset.x,
      y: position.y + info.offset.y,
    };
    setPosition(newPosition);
    
    const allPositions = JSON.parse(localStorage.getItem('floating_elements_position') || '{}');
    allPositions[elementId] = newPosition;
    localStorage.setItem('floating_elements_position', JSON.stringify(allPositions));
  };

  return { position, handleDragEnd };
}
