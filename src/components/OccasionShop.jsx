import React from 'react';
import { useNavigate } from 'react-router-dom';
import './OccasionShop.css';

const OCCASIONS = [
  { id: 'wedding', name: 'Wedding', icon: '👑', color: '#f9f0e5' },
  { id: 'engagement', name: 'Engagement', icon: '💍', color: '#f4f0f8' },
  { id: 'anniversary', name: 'Anniversary', icon: '🥂', color: '#f8f0f0' },
  { id: 'gifting', name: 'Gifting', icon: '🎁', color: '#f0f8f4' },
  { id: 'festival', name: 'Festivals', icon: '🪔', color: '#fff5e6' },
  { id: 'daily', name: 'Daily Wear', icon: '✨', color: '#f0f4f8' },
];

const OccasionShop = () => {
  const navigate = useNavigate();

  return (
    <div className="occasion-shop-bar">
      <div className="container">
        <div className="occasion-scroll-wrapper">
          <div className="occasion-track">
            {OCCASIONS.map(occ => (
              <button 
                key={occ.id} 
                className="occasion-pill"
                style={{ '--occ-bg': occ.color }}
                onClick={() => navigate(`/category/${encodeURIComponent(occ.name)}`)}
              >
                <div className="occasion-icon">{occ.icon}</div>
                <span className="occasion-name">{occ.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OccasionShop;
