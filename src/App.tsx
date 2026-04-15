/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { 
  ArrowLeft, 
  Search, 
  Truck, 
  LayoutDashboard, 
  Wallet, 
  Settings as SettingsIcon,
  CheckCircle2,
  UploadCloud,
  ChevronRight,
  MoreVertical,
  Filter,
  User,
  MessageCircle,
  Bot,
  ArrowUp,
  ExternalLink,
  Package, 
  RefreshCw,
  Database,
  CreditCard,
  QrCode,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Swal from 'sweetalert2';
import { cn } from './lib/utils';
import OCRScanner from './components/OCRScanner';
import ProductPreviewModal from './components/ProductPreviewModal';
import MovementCenterModal from './components/MovementCenterModal';
import { LedgerEntry, ViewMode, Status, VentaData, MainPanel, LASubPanel, FinanceSubPanel } from './types';
import { DASHBOARD_URL, MOCK_DATA, MOCK_VENTAS_DATA } from './constants';
import { useDraggable } from './hooks/useDraggable';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('MASTER');
  const [activeMainPanel, setActiveMainPanel] = useState<MainPanel>('LA');
  const [activeLASub, setActiveLASub] = useState<LASubPanel>('DASHBOARD');
  const [activeFinanceSub, setActiveFinanceSub] = useState<FinanceSubPanel>('LEDGER');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [bankFilter, setBankFilter] = useState('Todos los Bancos');
  const [clientFilter, setClientFilter] = useState('Todos los Clientes');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [ventasData, setVentasData] = useState<VentaData[]>(MOCK_VENTAS_DATA);
  const [isSyncing, setIsSyncing] = useState(false);
  const [exchangeRate, setExchangeRate] = useState(19.50);
  const [showScanner, setShowScanner] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<VentaData | null>(null);
  const [showMovementCenter, setShowMovementCenter] = useState(false);

  // Floating Elements Positions
  const whatsappPos = useDraggable('whatsapp', { x: 0, y: 0 });
  const assistantPos = useDraggable('assistant', { x: 0, y: 0 });
  const scrollTopPos = useDraggable('scrolltop', { x: 0, y: 0 });

  // Simulated google.script.run for the preview
  const syncVentas = () => {
    setIsSyncing(true);
    // Simulation of google.script.run.getVentasData()
    setTimeout(() => {
      setVentasData(MOCK_VENTAS_DATA);
      setIsSyncing(false);
      console.log("Datos sincronizados desde Google Sheets (Simulado)");
    }, 1500);
  };

  const handleScannerResult = (result: any) => {
    console.log("Resultado del scanner:", result);
    // Simulation of google.script.run.procesarImagenOCR()
    setVentasData(prev => prev.map(item => ({
      ...item,
      entregado: 'SI' 
    })));
  };

  const handleSaveSettings = () => {
    // Simulation of google.script.run.actualizarTipoCambioGlobal(exchangeRate)
    Swal.fire({
      title: '¡Sincronizando con Excel!',
      text: `Actualizando tipo de cambio a $${exchangeRate} en la nube...`,
      icon: 'info',
      showConfirmButton: false,
      timer: 1500,
      background: 'rgba(255, 255, 255, 0.9)',
      backdrop: `blur(10px)`,
    }).then(() => {
      Swal.fire({
        title: '¡Ajuste Exitoso!',
        text: `Tipo de Cambio actualizado. Todas las utilidades han sido recalculadas.`,
        icon: 'success',
        confirmButtonColor: '#00fbff',
        background: 'rgba(255, 255, 255, 0.9)',
        backdrop: `blur(10px)`,
      });
    });
  };

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000);
    const handleScroll = () => setShowScrollTop(window.scrollY > window.innerHeight * 0.5);
    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const filteredData = useMemo(() => {
    return MOCK_DATA.filter(item => {
      const matchesSearch = 
        item.product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.client.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesBank = bankFilter === 'Todos los Bancos' || item.card === bankFilter;
      const matchesClient = clientFilter === 'Todos los Clientes' || item.client === clientFilter;

      return matchesSearch && matchesBank && matchesClient;
    });
  }, [searchQuery, bankFilter, clientFilter]);

  const totalCostUsd = useMemo(() => {
    return filteredData.reduce((acc, item) => acc + item.costUsd, 0);
  }, [filteredData]);

  const projectedUtilityUsd = useMemo(() => {
    return filteredData.reduce((acc, item) => {
      const utilityMxn = item.salePrice - item.purchasePrice;
      return acc + (utilityMxn / item.exchangeRate);
    }, 0);
  }, [filteredData]);

  const getStatusColor = (status: Status) => {
    switch (status) {
      case 'RECIBIDO': return 'bg-enterprise-accent/10 text-enterprise-accent';
      case 'EN TRÁNSITO': return 'bg-blue-100 text-blue-700';
      case 'DISCREPANCIA': return 'bg-enterprise-error/10 text-enterprise-error';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  if (showSplash) {
    return (
      <div className="fixed inset-0 bg-enterprise-primary flex items-center justify-center z-[9999]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          className="text-center"
        >
          <h1 className="text-white font-display text-4xl font-bold tracking-tighter mb-2">CONCEPTOS AI MX</h1>
          <p className="text-enterprise-accent font-sans text-sm tracking-[0.3em] font-medium">2026 PANUCO VER.</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-enterprise-bg text-enterprise-primary font-sans">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full flex justify-between items-center px-8 h-20 bg-white/90 backdrop-blur-xl z-50 border-b border-slate-200">
        <div className="flex items-center gap-6">
          <a 
            href={DASHBOARD_URL} 
            className="flex items-center gap-2 text-enterprise-secondary hover:text-enterprise-primary transition-all group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold tracking-widest text-xs uppercase">REGRESAR</span>
          </a>
          <div className="h-6 w-px bg-slate-200" />
          <h1 className="text-xl font-display font-bold text-enterprise-primary tracking-tight">Liquid Ledger</h1>
        </div>

        <div className="flex-1 max-w-md mx-12">
          <div className="relative flex items-center">
            <Search className="absolute left-3 w-4 h-4 text-enterprise-secondary" />
            <input 
              type="text" 
              placeholder="Buscar productos, clientes o tarjetas..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-enterprise-primary/5 focus:border-enterprise-primary transition-all placeholder:text-enterprise-secondary/60"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setViewMode(viewMode === 'MASTER' ? 'OPERADOR' : 'MASTER')}
            className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-enterprise-secondary hover:bg-slate-50 transition-all"
          >
            VISTA: {viewMode}
          </button>
          <button className="px-6 py-2.5 rounded-xl bg-enterprise-primary text-white text-sm font-bold hover:bg-slate-800 active:scale-95 transition-all">
            Corte de Envío
          </button>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <aside className="fixed left-0 top-20 bottom-0 w-64 bg-white border-r border-slate-200 p-6 z-40">
        <nav className="space-y-2">
          <p className="text-[10px] font-black text-enterprise-secondary uppercase tracking-[0.3em] mb-4 ml-4">Módulos Principales</p>
          
          <button
            onClick={() => setActiveMainPanel('LA')}
            className={cn(
              "w-full flex items-center justify-between px-4 py-4 rounded-2xl transition-all group border",
              activeMainPanel === 'LA' 
                ? "bg-enterprise-primary text-white border-enterprise-primary shadow-xl shadow-slate-200" 
                : "bg-white text-enterprise-secondary border-slate-100 hover:border-slate-200 hover:text-enterprise-primary"
            )}
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                activeMainPanel === 'LA' ? "bg-white/10" : "bg-slate-50 group-hover:bg-slate-100"
              )}>
                <Truck className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm">LA</p>
                <p className="text-[8px] uppercase tracking-widest opacity-60">Logistics Admin</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => setActiveMainPanel('FINANCE')}
            className={cn(
              "w-full flex items-center justify-between px-4 py-4 rounded-2xl transition-all group border",
              activeMainPanel === 'FINANCE' 
                ? "bg-enterprise-primary text-white border-enterprise-primary shadow-xl shadow-slate-200" 
                : "bg-white text-enterprise-secondary border-slate-100 hover:border-slate-200 hover:text-enterprise-primary"
            )}
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
                activeMainPanel === 'FINANCE' ? "bg-white/10" : "bg-slate-50 group-hover:bg-slate-100"
              )}>
                <Wallet className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="font-bold text-sm">Finance Dept</p>
                <p className="text-[8px] uppercase tracking-widest opacity-60">Master Ledger</p>
              </div>
            </div>
          </button>

          <div className="pt-8 space-y-4">
            <p className="text-[10px] font-black text-enterprise-secondary uppercase tracking-[0.3em] ml-4">Acciones Rápidas</p>
            <button
              onClick={() => setShowMovementCenter(true)}
              className="w-full flex items-center gap-4 px-4 py-5 rounded-[24px] bg-enterprise-accent text-white shadow-lg shadow-enterprise-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <Plus className="w-6 h-6" />
              </div>
              <div className="text-left">
                <p className="font-black text-sm uppercase tracking-widest">Registrar</p>
                <p className="text-[8px] uppercase tracking-widest opacity-80">Movimiento Universal</p>
              </div>
            </button>
          </div>

          <div className="pt-8 space-y-2">
            <p className="text-[10px] font-black text-enterprise-secondary uppercase tracking-[0.3em] mb-4 ml-4">Configuración</p>
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-enterprise-secondary hover:bg-slate-50 hover:text-enterprise-primary transition-all font-bold text-sm">
              <SettingsIcon className="w-5 h-5" />
              Ajustes Globales
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="ml-64 pt-28 p-8 pb-40">
        <div className="max-w-7xl mx-auto">
          
          {/* Sub-Navigation Tabs */}
          <div className="flex gap-4 mb-10">
            {activeMainPanel === 'LA' ? (
              <>
                <button 
                  onClick={() => setActiveLASub('DASHBOARD')}
                  className={cn(
                    "px-6 py-2.5 rounded-xl text-xs font-bold transition-all border",
                    activeLASub === 'DASHBOARD' 
                      ? "bg-enterprise-accent text-white border-enterprise-accent shadow-lg shadow-enterprise-accent/20" 
                      : "bg-white text-enterprise-secondary border-slate-200 hover:border-slate-300"
                  )}
                >
                  Dashboard
                </button>
                <button 
                  onClick={() => setActiveLASub('SHIPMENTS')}
                  className={cn(
                    "px-6 py-2.5 rounded-xl text-xs font-bold transition-all border",
                    activeLASub === 'SHIPMENTS' 
                      ? "bg-enterprise-accent text-white border-enterprise-accent shadow-lg shadow-enterprise-accent/20" 
                      : "bg-white text-enterprise-secondary border-slate-200 hover:border-slate-300"
                  )}
                >
                  Shipments
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={() => setActiveFinanceSub('LEDGER')}
                  className={cn(
                    "px-6 py-2.5 rounded-xl text-xs font-bold transition-all border",
                    activeFinanceSub === 'LEDGER' 
                      ? "bg-enterprise-accent text-white border-enterprise-accent shadow-lg shadow-enterprise-accent/20" 
                      : "bg-white text-enterprise-secondary border-slate-200 hover:border-slate-300"
                  )}
                >
                  Ledger
                </button>
                <button 
                  onClick={() => setActiveFinanceSub('SETTINGS')}
                  className={cn(
                    "px-6 py-2.5 rounded-xl text-xs font-bold transition-all border",
                    activeFinanceSub === 'SETTINGS' 
                      ? "bg-enterprise-accent text-white border-enterprise-accent shadow-lg shadow-enterprise-accent/20" 
                      : "bg-white text-enterprise-secondary border-slate-200 hover:border-slate-300"
                  )}
                >
                  Settings
                </button>
              </>
            )}
          </div>

          <AnimatePresence mode="wait">
            {activeMainPanel === 'LA' && activeLASub === 'DASHBOARD' && (
              <motion.div 
                key="la-dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
              >
                <div className="bg-white p-8 rounded-[24px] border border-slate-200 shadow-sm hover:shadow-md transition-all">
                  <div className="w-14 h-14 bg-enterprise-primary/5 rounded-2xl flex items-center justify-center mb-6">
                    <Package className="w-7 h-7 text-enterprise-primary" />
                  </div>
                  <p className="text-[10px] font-black text-enterprise-secondary uppercase tracking-[0.2em] mb-2">Total Stock</p>
                  <h4 className="text-4xl font-display font-bold text-enterprise-primary">1,284</h4>
                  <div className="mt-4 flex items-center gap-2 text-enterprise-accent">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-xs font-bold">+12% vs ayer</span>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[24px] border border-slate-200 shadow-sm hover:shadow-md transition-all">
                  <div className="w-14 h-14 bg-enterprise-accent/5 rounded-2xl flex items-center justify-center mb-6">
                    <Truck className="w-7 h-7 text-enterprise-accent" />
                  </div>
                  <p className="text-[10px] font-black text-enterprise-secondary uppercase tracking-[0.2em] mb-2">Pendientes Entrega</p>
                  <h4 className="text-4xl font-display font-bold text-enterprise-primary">42</h4>
                  <div className="mt-4 flex items-center gap-2 text-enterprise-error">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-xs font-bold">8 Urgentes</span>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[24px] border border-slate-200 shadow-sm hover:shadow-md transition-all">
                  <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                    <RefreshCw className="w-7 h-7 text-blue-600" />
                  </div>
                  <p className="text-[10px] font-black text-enterprise-secondary uppercase tracking-[0.2em] mb-2">Últimos Movimientos</p>
                  <h4 className="text-4xl font-display font-bold text-enterprise-primary">156</h4>
                  <div className="mt-4 flex items-center gap-2 text-enterprise-secondary">
                    <LayoutDashboard className="w-4 h-4" />
                    <span className="text-xs font-bold">Ver historial</span>
                  </div>
                </div>
              </motion.div>
            )}

            {activeMainPanel === 'LA' && activeLASub === 'SHIPMENTS' && (
              <motion.div 
                key="la-shipments"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-[24px] border border-slate-200 overflow-hidden shadow-sm"
              >
                <div className="grid grid-cols-5 gap-4 px-8 py-5 bg-slate-50 border-b border-slate-200 text-[10px] font-black text-enterprise-secondary uppercase tracking-[0.2em]">
                  <div>Artículo</div>
                  <div>Cliente</div>
                  <div className="text-center">Status Entrega</div>
                  <div className="text-center">Acción</div>
                  <div className="text-right">Detalles</div>
                </div>
                <div className="divide-y divide-slate-100">
                  {ventasData.map((item, index) => (
                    <div key={index} className="grid grid-cols-5 gap-4 px-8 py-5 items-center hover:bg-slate-50/50 transition-all group">
                      <div className="flex items-center gap-4">
                        <div 
                          onClick={() => setSelectedProduct(item)}
                          className="w-12 h-12 rounded-full overflow-hidden border-2 border-enterprise-accent shadow-[0_0_10px_rgba(16,185,129,0.2)] cursor-pointer hover:scale-110 transition-transform duration-300 bg-slate-100"
                        >
                          <img 
                            src={item.urlImagen || 'https://via.placeholder.com/100?text=AI'} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-enterprise-primary">{item.articulo}</span>
                          <span className="text-[9px] font-black text-enterprise-accent uppercase tracking-widest">${item.utilidad.toLocaleString()} UTILIDAD</span>
                        </div>
                      </div>
                      <div className="text-xs font-medium text-slate-600">{item.cliente || 'N/A'}</div>
                      <div className="flex justify-center">
                        <div className={cn(
                          "h-3.5 w-3.5 rounded-full border-2",
                          item.entregado === 'SI' ? 'bg-enterprise-accent border-white shadow-[0_0_8px_#10B981]' : 'bg-enterprise-error border-white shadow-[0_0_8px_#EF4444]'
                        )} />
                      </div>
                      <div className="flex justify-center">
                        {item.entregado === 'NO' ? (
                          <button 
                            onClick={() => setShowScanner(true)}
                            className="flex items-center gap-2 px-4 py-1.5 bg-enterprise-primary text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all"
                          >
                            <QrCode className="w-3 h-3" />
                            Escanear QR
                          </button>
                        ) : (
                          <span className="text-[10px] font-black text-enterprise-accent uppercase tracking-widest">ENTREGADO</span>
                        )}
                      </div>
                      <div className="text-right">
                        <button className="p-2 hover:bg-slate-100 rounded-lg transition-all">
                          <ChevronRight className="w-4 h-4 text-enterprise-secondary" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeMainPanel === 'FINANCE' && activeFinanceSub === 'LEDGER' && (
              <motion.div 
                key="fin-ledger"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-white rounded-[24px] border border-slate-200 overflow-hidden shadow-sm"
              >
                <div className="grid grid-cols-5 gap-4 px-8 py-5 bg-slate-50 border-b border-slate-200 text-[10px] font-black text-enterprise-secondary uppercase tracking-[0.2em]">
                  <div>Concepto</div>
                  <div>Costo (USD)</div>
                  <div>Venta (MXN)</div>
                  <div>Utilidad</div>
                  <div className="text-right">Status Pago</div>
                </div>
                <div className="divide-y divide-slate-100">
                  {ventasData.map((item, index) => (
                    <div key={index} className="grid grid-cols-5 gap-4 px-8 py-5 items-center hover:bg-slate-50/50 transition-all group">
                      <div className="flex items-center gap-4">
                        <div 
                          onClick={() => setSelectedProduct(item)}
                          className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#06B6D4] shadow-[0_0_10px_rgba(6,182,212,0.2)] cursor-pointer hover:scale-110 transition-transform duration-300 bg-slate-100"
                        >
                          <img 
                            src={item.urlImagen || 'https://via.placeholder.com/100?text=AI'} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="text-sm font-bold text-enterprise-primary">{item.articulo}</div>
                      </div>
                      <div className="text-xs font-medium text-slate-500">${(item.precioCompra / exchangeRate).toFixed(2)}</div>
                      <div className="text-xs font-medium text-slate-700">${item.precioVenta.toLocaleString()}</div>
                      <div className="text-sm font-black text-[#06B6D4] drop-shadow-[0_2px_4px_rgba(6,182,212,0.1)]">
                        ${item.utilidad.toLocaleString()}
                      </div>
                      <div className="text-right">
                        <span className={cn(
                          "px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest",
                          item.abonadoAmex === 'SI' ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
                        )}>
                          {item.abonadoAmex === 'SI' ? 'AMEX ABONADO' : 'INVEX PENDIENTE'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeMainPanel === 'FINANCE' && activeFinanceSub === 'SETTINGS' && (
              <motion.div 
                key="fin-settings"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-2xl"
              >
                <div className="bg-white p-8 rounded-[24px] border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 bg-enterprise-primary rounded-2xl flex items-center justify-center text-white">
                      <DollarSign className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-display font-bold text-enterprise-primary">Configuración Financiera</h4>
                      <p className="text-xs text-enterprise-secondary font-bold uppercase tracking-widest">Ajustes de Mercado</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black text-enterprise-secondary uppercase tracking-[0.2em] ml-1">Tipo de Cambio (USD/MXN)</label>
                      <div className="relative">
                        <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-enterprise-secondary" />
                        <input 
                          type="number"
                          step="0.01"
                          value={exchangeRate}
                          onChange={(e) => setExchangeRate(parseFloat(e.target.value))}
                          className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-lg font-bold text-enterprise-primary focus:ring-4 focus:ring-enterprise-primary/5 focus:border-enterprise-primary transition-all"
                        />
                      </div>
                      <p className="text-[10px] text-enterprise-secondary font-medium italic ml-1 mt-1">Este valor afecta todos los cálculos de utilidad en tiempo real.</p>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black text-enterprise-secondary uppercase tracking-[0.2em] ml-1">Comisión por Venta (%)</label>
                      <input 
                        type="number"
                        defaultValue={5}
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 px-6 text-lg font-bold text-enterprise-primary focus:ring-4 focus:ring-enterprise-primary/5 focus:border-enterprise-primary transition-all"
                      />
                    </div>

                    <button 
                      onClick={handleSaveSettings}
                      className="w-full py-4 bg-enterprise-primary text-white rounded-2xl font-black uppercase tracking-[0.2em] hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 mt-4"
                    >
                      Guardar Cambios
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Floating Footer Summary */}
      <AnimatePresence>
        {viewMode === 'MASTER' && (
          <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-24 right-8 left-72 bg-white p-6 rounded-2xl shadow-xl border border-slate-200 z-50"
          >
            <div className="flex justify-between items-center">
              <div className="flex gap-16 ml-4">
                <div>
                  <p className="text-[10px] font-bold text-enterprise-secondary uppercase tracking-[0.2em] mb-1">Total Costo</p>
                  <p className="text-3xl font-display font-bold text-enterprise-primary">
                    ${totalCostUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })} 
                    <span className="text-sm font-bold text-enterprise-secondary ml-2">USD</span>
                  </p>
                </div>
                <div className="h-12 w-px bg-slate-200 self-center" />
                <div>
                  <p className="text-[10px] font-bold text-enterprise-secondary uppercase tracking-[0.2em] mb-1">Utilidad Proyectada</p>
                  <p className="text-3xl font-display font-bold text-enterprise-accent">
                    +${projectedUtilityUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })} 
                    <span className="text-sm font-bold text-enterprise-secondary ml-2">USD</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <button className="px-8 py-3.5 rounded-xl bg-slate-50 text-enterprise-primary font-bold text-sm border border-slate-200 hover:bg-slate-100 transition-all">
                  Exportar Reporte
                </button>
                <button className="px-10 py-3.5 rounded-xl bg-enterprise-primary text-white font-bold text-sm hover:bg-slate-800 active:scale-95 transition-all">
                  Ejecutar Cierre
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Footer & Disclaimer */}
      <footer className="fixed bottom-0 w-full bg-white border-t border-slate-200 py-4 px-8 z-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-[10px] font-bold text-enterprise-primary uppercase tracking-widest">CONCEPTOS AI MX - PANUCO VER.</p>
            <a 
              href="https://wa.me/528332892730" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[10px] font-bold text-enterprise-secondary hover:text-enterprise-accent transition-all flex items-center gap-1 mt-1"
            >
              VENTAS Y SERVICIO: +52 833 289 2730 <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <div className="text-center md:text-right">
            <p className="text-[10px] font-bold text-enterprise-warning uppercase tracking-widest">
              No somos una entidad gubernamental. No reemplaza asesoría fiscal profesional.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Draggable Elements */}
      <div className="fixed inset-0 pointer-events-none z-[9999]">
        {/* WhatsApp Widget */}
        <motion.a
          drag
          dragMomentum={false}
          onDragEnd={whatsappPos.handleDragEnd}
          style={{ x: whatsappPos.position.x, y: whatsappPos.position.y }}
          href="https://wa.me/528332892730"
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto absolute bottom-32 right-8 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-xl cursor-grab active:cursor-grabbing hover:scale-110 transition-transform"
        >
          <MessageCircle className="w-7 h-7" />
        </motion.a>

        {/* AI Assistant Widget */}
        <motion.button
          drag
          dragMomentum={false}
          onDragEnd={assistantPos.handleDragEnd}
          style={{ x: assistantPos.position.x, y: assistantPos.position.y }}
          className="pointer-events-auto absolute bottom-52 right-8 w-14 h-14 bg-[#06B6D4] rounded-full flex items-center justify-center text-white shadow-xl cursor-grab active:cursor-grabbing hover:scale-110 transition-transform"
        >
          <Bot className="w-7 h-7" />
        </motion.button>

        {/* Scroll to Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              drag
              dragMomentum={false}
              onDragEnd={scrollTopPos.handleDragEnd}
              style={{ x: scrollTopPos.position.x, y: scrollTopPos.position.y }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="pointer-events-auto absolute bottom-72 right-8 w-14 h-14 bg-enterprise-primary rounded-full flex items-center justify-center text-white shadow-xl cursor-grab active:cursor-grabbing hover:scale-110 transition-transform"
            >
              <ArrowUp className="w-7 h-7" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* OCR Scanner Modal */}
      <AnimatePresence>
        {showScanner && (
          <OCRScanner 
            onClose={() => setShowScanner(false)}
            onResult={handleScannerResult}
          />
        )}
      </AnimatePresence>

      {/* Product Preview Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductPreviewModal 
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>

      {/* Movement Center Modal */}
      <AnimatePresence>
        {showMovementCenter && (
          <MovementCenterModal 
            isOpen={showMovementCenter}
            onClose={() => setShowMovementCenter(false)}
            defaultExchangeRate={exchangeRate}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
