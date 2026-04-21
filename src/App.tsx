import React from 'react';
import { useBitcoinData } from './hooks/useBitcoinData';
import PriceCard from './components/molecules/PriceCard/PriceCard';
import ParallaxBackground from './components/atoms/ParallaxBackground/ParallaxBackground';
import './App.scss';

const App: React.FC = () => {
  const { price, history, loading, error, refresh } = useBitcoinData();

  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="landing-page">
      <ParallaxBackground />
      
      <header className="landing-page__header">
        <h1 className="landing-page__title">CryptoPulse</h1>
        <p className="landing-page__subtitle">Real-time Bitcoin Monitoring</p>
      </header>

      <main className="landing-page__main">
        {loading ? (
          <div className="loader">Updating Pulse...</div>
        ) : (
          <PriceCard 
            title="Bitcoin pulse" 
            price={price} 
            history={history} 
            onRefresh={refresh}
          />
        )}
      </main>

      <footer className="landing-page__footer">
        <p>&copy; 2026 All rights reserved, Andres Corporation</p>
      </footer>
    </div>
  );
}

export default App;
