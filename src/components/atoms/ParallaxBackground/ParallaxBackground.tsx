import React, { useEffect, useState, CSSProperties } from 'react';
import './ParallaxBackground.scss';

// Extendemos CSSProperties para que acepte variables personalizadas de CSS
interface ParallaxStyle extends CSSProperties {
  '--move-x'?: number;
  '--move-y'?: number;
}

const ParallaxBackground: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const style: ParallaxStyle = {
    '--move-x': mousePos.x,
    '--move-y': mousePos.y,
  };

  return (
    <div className="parallax" style={style}>
      <div className="parallax__layer parallax__layer--back"></div>
      <div className="parallax__layer parallax__layer--mid"></div>
      <div className="parallax__layer parallax__layer--front"></div>
      <div className="parallax__layer parallax__layer--glow"></div>
    </div>
  );
};

export default ParallaxBackground;
