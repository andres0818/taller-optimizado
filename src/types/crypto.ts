/**
 * Tipos base para la aplicación de Cripto
 */

export interface BitcoinData {
  price: number | null;
  history: [number, number][]; // [timestamp, price]
  loading: boolean;
  error: string | null;
}

// Usamos Pick para definir qué campos necesitamos específicamente para el Hook
export type BitcoinHookData = Pick<BitcoinData, 'price' | 'history' | 'loading' | 'error'> & {
  refresh: () => Promise<void>;
};

// Usamos Omit para los props del componente, ya que no necesita el estado de 'loading' o 'error' directamente
// para renderizar la tarjeta, eso lo maneja el padre.
export interface PriceCardProps extends Omit<BitcoinData, 'loading' | 'error'> {
  title: string;
  onRefresh: () => void;
}

// Ejemplo de Partial: para cuando queremos actualizar solo una parte del estado
export type BitcoinDataUpdate = Partial<BitcoinData>;

// Ejemplo de Exclude/Extract: para tipos de variantes (si tuviéramos más criptos)
export type CryptoSymbol = 'BTC' | 'ETH' | 'LTC';
export type PrimaryCrypto = Extract<CryptoSymbol, 'BTC'>;
export type OtherCryptos = Exclude<CryptoSymbol, 'BTC'>;
