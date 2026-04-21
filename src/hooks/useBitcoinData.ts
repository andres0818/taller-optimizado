import { useState, useEffect, useCallback } from 'react';
import api from '../api/apiConfig';
import { BitcoinData, BitcoinHookData, BitcoinDataUpdate } from '../types/crypto';

export const useBitcoinData = (): BitcoinHookData => {
  // Inicializamos el estado con la interfaz completa
  const [data, setData] = useState<BitcoinData>({ 
    price: null, 
    history: [], 
    loading: true, 
    error: null 
  });

  const fetchData = async () => {
    try {
      const [priceRes, historyRes] = await Promise.all([
        api.get('/simple/price?ids=bitcoin&vs_currencies=usd'),
        api.get('/coins/bitcoin/market_chart?vs_currency=usd&days=7&interval=daily')
      ]);

      // Aquí podrías usar una función de actualización que use Partial, pero React ya lo hace con el spread
      // Lo forzamos aquí para demostrar el uso de Partial si fuera una función de ayuda separada.
      const updateState = (update: BitcoinDataUpdate) => {
        setData((prev) => ({ ...prev, ...update }));
      };

      updateState({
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
