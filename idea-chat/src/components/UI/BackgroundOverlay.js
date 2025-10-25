import React from 'react';
import './BackgroundOverlay.css';

const BackgroundOverlay = ({ backgroundImage }) => {
  return (
    <div
      className="background-overlay"
      id="backgroundOverlay"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none'
      }}
    />
  );
};

export default BackgroundOverlay;
