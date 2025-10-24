import React from 'react';
import bdoAd from '../ads/bdo.jpg';
import bdo1Ad from '../ads/bdo1.jpg';

const LeftSidebar = () => {
  return (
    <div className="left-sidebar">
      <div className="ad-container">
        <div className="ad-item">
          <img src={bdoAd} alt="BDO Advertisement" />
        </div>
        <div className="ad-item">
          <img src={bdo1Ad} alt="BDO Advertisement" />
        </div>
      </div>
    </div>
  );
};

export default LeftSidebar;
