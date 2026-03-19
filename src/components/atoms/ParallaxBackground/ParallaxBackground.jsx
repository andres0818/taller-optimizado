import React, { useEffect, useState } from 'react';
import './ParallaxBackground.scss';

const ParallaxBackground = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {

      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const style = {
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
