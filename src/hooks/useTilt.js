import { useState, useCallback } from 'react';

/**
 * Hook para efecto de inclinación 3D
 * @param {number} maxRotation - Máximo ángulo de rotación
 * @returns {object} { style, onMouseMove, onMouseLeave }
 */
export const useTilt = (maxRotation = 15) => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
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

  const style = {
    transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
    transition: rotation.x === 0 && rotation.y === 0 ? 'transform 0.5s ease' : 'none',
  };

  return { style, onMouseMove: handleMouseMove, onMouseLeave: handleMouseLeave };
};
