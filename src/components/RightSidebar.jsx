import React from 'react';
import tanksAd from '../ads/tanks.jpg';

const RightSidebar = () => {
  return (
    <div className="right-sidebar">
      <div className="ad-container">
        <div className="ad-item">
          <img src={tanksAd} alt="Tank Advertisement" />
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;
