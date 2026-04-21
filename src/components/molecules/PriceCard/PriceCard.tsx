import React, { useState } from 'react';
import { useTilt } from '../../../hooks/useTilt';
import Button from '../../atoms/Button/Button';
import { PriceCardProps } from '../../../types/crypto';
import './PriceCard.scss';

const PriceCard: React.FC<PriceCardProps> = ({ title, price, history, onRefresh }) => {
  const { style, onMouseMove, onMouseLeave } = useTilt(10);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  const formatPrice = (p: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(p);
  };

  return (
    <div 
      className="card"
      style={style}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div className="card__header">
        <h2 className="card__title">{title}</h2>
        <span className="card__symbol">BTC</span>
      </div>

      <div className="card__content">
        <p className="card__price">{price ? formatPrice(price) : 'Loading...'}</p>
        <p className="card__label">Current Price</p>
      </div>

      <div className="card__actions">
        <Button onClick={() => setShowHistory(!showHistory)} variant="secondary">
          {showHistory ? 'Hide History' : 'View History'}
        </Button>
        <Button onClick={onRefresh}>Refresh</Button>
      </div>

      <div className={`card__history-wrapper ${showHistory ? 'card__history-wrapper--visible' : ''}`}>
        <div className="card__history">
          <h3 className="card__history-title">Last 7 Days (Avg)</h3>
          <ul className="card__history-list">
            {history.map(([timestamp, val], index) => (
              <li key={timestamp} className="card__history-item">
                <span className="card__history-date">Day {index + 1}:</span>
                <span className="card__history-val">{formatPrice(val)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PriceCard;
