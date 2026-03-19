import { useState, useEffect } from 'react';
import api from '../api/apiConfig';

export const useBitcoinData = () => {
  const [data, setData] = useState({ price: null, history: [], loading: true, error: null });

  const fetchData = async () => {
    try {
      const [priceRes, historyRes] = await Promise.all([
        api.get('/simple/price?ids=bitcoin&vs_currencies=usd'),
        api.get('/coins/bitcoin/market_chart?vs_currency=usd&days=7&interval=daily')
      ]);

      setData({
        price: priceRes.data.bitcoin.usd,
        history: historyRes.data.prices,
        loading: false,
        error: null
      });
    } catch (err) {
      setData((prev) => ({ ...prev, loading: false, error: 'Error fetching crypto data' }));
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  return { ...data, refresh: fetchData };
};
