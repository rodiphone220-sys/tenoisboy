export type Status = 'RECIBIDO' | 'EN TRÁNSITO' | 'DISCREPANCIA' | 'PENDIENTE' | 'EN CAMINO' | 'MX';

export interface Product {
  id: string;
  name: string;
  sku: string;
  imageUrl: string;
}

export interface LedgerEntry {
  id: string;
  product: Product;
  card: 'Amex Azul' | 'Plata' | 'Invex';
  costUsd: number;
  exchangeRate: number;
  salePrice: number;
  purchasePrice: number;
  status: Status;
  client: string;
}

export interface VentaData {
  articulo: string;
  precioVenta: number;
  precioCompra: number;
  utilidad: number;
  abonadoAmex: 'SI' | 'NO';
  entregado: 'SI' | 'NO';
  cliente?: string;
  urlImagen?: string;
}

export type MainPanel = 'LA' | 'FINANCE';
export type LASubPanel = 'DASHBOARD' | 'SHIPMENTS';
export type FinanceSubPanel = 'LEDGER' | 'SETTINGS';

export type ViewMode = 'MASTER' | 'OPERADOR';
