import { LedgerEntry, VentaData } from './types';

export const DASHBOARD_URL = "https://tu-url-del-dashboard-principal.com";

export const MOCK_DATA: LedgerEntry[] = [
  {
    id: '1',
    product: {
      id: 'p1',
      name: 'Nike Air Max 270',
      sku: 'NK-270-RD',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkNyB-AdpDQ6Ol7a1MF5exshmmm9jDzJZXhqvqtGPqxuuzkCc6HQ-991iBZzFe5JkhcKYqLpj-SLnyFtq8sCD2_VnUN0fu2Jd--ujxpc6UHF_eSqmlC1AR6iWm2GA-hz7qV4YfdC3bhSMmbNREev9qpimaRCff5awMk-C0iVTD672cyLQl-13il7To8DbyBwoiGB-C6RTrpeeNWSlN44AobI7cgySzRH5VthO_DO_eHGKpRr2EVmJbcSMIYG148llcuX0A0hn0CRmr',
    },
    card: 'Amex Azul',
    costUsd: 150.00,
    exchangeRate: 17.24,
    salePrice: 3200,
    purchasePrice: 2586, // 150 * 17.24
    status: 'RECIBIDO',
    client: 'Jose Luis Norato',
  },
  {
    id: '2',
    product: {
      id: 'p2',
      name: 'Prada Leather Tote',
      sku: 'PR-TOTE-BN',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAl2AKSTWklBn0oxhrQpMuFBrAsfMdnXyKaslJZPtOrOhwdN9LhG3CRpNzQwuTY3RgNIxZWxlHwractKsLwxuKFlK8hEqppVPAMuMc4VdF7NNsU8HWDnxQIwNUb3bwDXKlKqEFMXUfkdA2OKZ4XoaMdmfFjCrNq_-oH6KCXAw8htwuA20cZwfuiWCNWES2o8Kc70m7H_dfH8P_4N9Ka5R-vcBx8AD_zuj6ve_EF02nme4dZnIy0TmA7cDAwXGXY-CJRfRCqQ9GcvJXL',
    },
    card: 'Plata',
    costUsd: 2400.00,
    exchangeRate: 17.21,
    salePrice: 48000,
    purchasePrice: 41304,
    status: 'EN TRÁNSITO',
    client: 'Premium Retailers',
  },
  {
    id: '3',
    product: {
      id: 'p3',
      name: 'Balenciaga Runner',
      sku: 'BL-RN-99',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2_yH_lLsWSNFAsTnG1OfiGeJUAnNrangKz90n-CKJI5E4CuA9JDI8vSwc8kwJQ0_R4DIxUvVQ2MXRurpuRj3lszhHBghFqW7JrOUG_Auz9BHW1ewNSNyv8uC5pod0Plm1h7EU9QTWPCzk1heiBwFvXP_Fiarg_clv_oitrDU_JhZsYty24muTsIqHyJi9Rex5bJ_9IGsWc0j_lUQe0MLYMCwQyQYwtQpfKU8WZksH-w2BSF60jTeYKTw27URFAe-ZWeKm1LpVzHQw',
    },
    card: 'Invex',
    costUsd: 890.00,
    exchangeRate: 17.25,
    salePrice: 15200,
    purchasePrice: 15352.5,
    status: 'DISCREPANCIA',
    client: 'Direct Consumer',
  },
  {
    id: '4',
    product: {
      id: 'p4',
      name: 'Jimmy Choo Pumps',
      sku: 'JC-PM-GR',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLSiqJHpPtrby5qCobQKlgXISt8Fg5HGk2gYQIw8BUgT3__UmJe9jAh1Z3SQ6jLGSBYc5S2PgwclqtORLHmdDL5iLrolj-KTFH9vX1F20D23Iy2u_GPc32-j0o_lP5MQ6GAQ-rgb0c20Cyj-pYgXcY1gxcTc_WI4Zk8NVTTQhtgAAodsg0d_JeL5rjfPuZVTliVl0b_5PS_VigpaNMnW-Vuf0VFL4kkCd8H1BbOXDEr3fc9vFPDIqj7aC-CPrTcoy3HmlNmIDiYcm7',
    },
    card: 'Amex Azul',
    costUsd: 725.00,
    exchangeRate: 17.24,
    salePrice: 14500,
    purchasePrice: 12499,
    status: 'RECIBIDO',
    client: 'Jose Luis Norato',
  },
];

export const MOCK_VENTAS_DATA: VentaData[] = [
  {
    articulo: 'iPhone 15 Pro Max',
    precioVenta: 25500,
    precioCompra: 21000,
    utilidad: 4500,
    abonadoAmex: 'SI',
    entregado: 'SI',
    cliente: 'Jose Luis Norato',
    urlImagen: 'https://picsum.photos/seed/iphone/400/400'
  },
  {
    articulo: 'MacBook Air M3',
    precioVenta: 22000,
    precioCompra: 18500,
    utilidad: 3500,
    abonadoAmex: 'NO',
    entregado: 'SI',
    cliente: 'Premium Retailers',
    urlImagen: 'https://picsum.photos/seed/macbook/400/400'
  },
  {
    articulo: 'AirPods Pro 2',
    precioVenta: 4500,
    precioCompra: 3200,
    utilidad: 1300,
    abonadoAmex: 'SI',
    entregado: 'NO',
    cliente: 'Direct Consumer',
    urlImagen: 'https://picsum.photos/seed/airpods/400/400'
  },
  {
    articulo: 'Apple Watch Ultra',
    precioVenta: 18000,
    precioCompra: 15500,
    utilidad: 2500,
    abonadoAmex: 'NO',
    entregado: 'NO',
    cliente: 'Jose Luis Norato',
    urlImagen: 'https://picsum.photos/seed/watch/400/400'
  }
];
