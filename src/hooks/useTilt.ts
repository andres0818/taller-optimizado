import React, { useState, useCallback } from 'react';

interface TiltState {
  x: number;
  y: number;
}

interface UseTiltReturn {
  style: React.CSSProperties;
  onMouseMove: (e: React.MouseEvent<HTMLElement>) => void;
  onMouseLeave: () => void;
}

/**
 * Hook para efecto de inclinación 3D
 * @param {number} maxRotation - Máximo ángulo de rotación
 * @returns {UseTiltReturn} { style, onMouseMove, onMouseLeave }
 */
export const useTilt = (maxRotation = 15): UseTiltReturn => {
  const [rotation, setRotation] = useState<TiltState>({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    const rotateX = (mouseY / (height / 2)) * -maxRotation;
    const rotateY = (mouseX / (width / 2)) * maxRotation;

    setRotation({ x: rotateX, y: rotateY });
  }, [maxRotation]);

  const handleMouseLeave = useCallback(() => {
    setRotation({ x: 0, y: 0 });
  }, []);

  const style: React.CSSProperties = {
    transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
    transition: rotation.x === 0 && rotation.y === 0 ? 'transform 0.5s ease' : 'none',
  };

  return { style, onMouseMove: handleMouseMove, onMouseLeave: handleMouseLeave };
};
