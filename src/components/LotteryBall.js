// LotteryBall.js
import React from 'react';

const LotteryBall = ({ number, isLast }) => {
  const ballStyle = {
    backgroundColor: '#fff',
    border: '2px solid #ccc',
    borderRadius: '50%',
    textAlign: 'center',
    lineHeight: '60px',
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
    width: '60px',
    height: '60px',
    position: 'relative',
    perspective: '1000px',
    transform: 'rotateX(360deg) rotateY(360deg) scale(1.2)',
    transition: 'transform 0.3s ease',
  };

  const starStyle = {
    position: 'absolute',
    top: '-44px',
    left: '50%',
    transform: 'translateX(-50%)',
    fontSize: '24px',
    color: 'gold',
  };

  return (
    <div className="lottery-ball" style={ballStyle}>
      {isLast ? <div style={starStyle}>★</div> : null}
      {number}
    </div>
  );
};

export default LotteryBall;

