import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  CreditCard, 
  ShoppingBag, 
  Package, 
  Users, 
  Calendar, 
  DollarSign, 
  FileText, 
  Camera,
  CheckCircle2,
  Calculator,
  ArrowRight
} from 'lucide-react';
import { cn } from '../lib/utils';
import Swal from 'sweetalert2';

interface MovementCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultExchangeRate: number;
}

type Category = 'AMEX' | 'PEDIDOS' | 'STOCK' | 'CLIENTES';

export default function MovementCenterModal({ isOpen, onClose, defaultExchangeRate }: MovementCenterModalProps) {
  const [category, setCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState({
    fecha: new Date().toISOString().split('T')[0],
    cargo: '',
    concepto: '',
    pendiente: true,
    valorUSD: '',
    tipoCambio: defaultExchangeRate.toString(),
    notas: '',
    notasContador: '',
    cliente: '',
    modelo: '',
    estatus: 'PENDIENTE',
    costo: '',
    precio: ''
  });

  const [totalMxn, setTotalMxn] = useState(0);

  useEffect(() => {
    if (formData.valorUSD && formData.tipoCambio) {
      const calculatedTotal = parseFloat(formData.valorUSD) * parseFloat(formData.tipoCambio);
      setTotalMxn(calculatedTotal);
      
      // Auto-fill cargo for STOCK category as requested
      if (category === 'STOCK') {
        setFormData(prev => ({ ...prev, cargo: calculatedTotal.toFixed(2) }));
      }
    } else {
      setTotalMxn(0);
    }
  }, [formData.valorUSD, formData.tipoCambio, category]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    Swal.fire({
      title: '¡Registro Exitoso!',
      text: `El movimiento en ${category} ha sido guardado en Google Sheets.`,
      icon: 'success',
      confirmButtonColor: '#06B6D4',
      background: 'rgba(255, 255, 255, 0.9)',
      backdrop: `blur(10px)`,
    });
    
    onClose();
    setCategory(null);
  };

  if (!isOpen) return null;

  const isAmexOrStock = category === 'AMEX' || category === 'STOCK';

  return (
    <div className="fixed inset-0 z-[12000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        className="bg-white/20 backdrop-blur-3xl border border-white/30 rounded-[40px] shadow-[0_32px_64px_rgba(0,0,0,0.4)] max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="p-8 border-b border-white/10 flex justify-between items-center bg-white/5">
          <div>
            <h2 className="text-3xl font-display font-black text-white tracking-tight uppercase">Centro de Movimientos</h2>
            <p className="text-enterprise-accent text-xs font-bold tracking-[0.3em] uppercase mt-1">ADN Conceptos AI MX V5.1</p>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          {!category ? (
            <div className="space-y-8">
              <p className="text-white/60 text-center font-bold uppercase tracking-widest text-sm">Selecciona una categoría para registrar</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { id: 'AMEX', label: 'AMEX', icon: CreditCard, color: 'bg-blue-500' },
                  { id: 'PEDIDOS', label: 'Pedidos', icon: ShoppingBag, color: 'bg-purple-500' },
                  { id: 'STOCK', label: 'Stock', icon: Package, color: 'bg-enterprise-accent' },
                  { id: 'CLIENTES', label: 'Clientes', icon: Users, color: 'bg-orange-500' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCategory(item.id as Category)}
                    className="group relative p-8 rounded-[32px] bg-white/10 border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all text-center flex flex-col items-center gap-4 overflow-hidden"
                  >
                    <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3", item.color)}>
                      <item.icon className="w-8 h-8" />
                    </div>
                    <span className="text-white font-black uppercase tracking-widest text-sm">{item.label}</span>
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <motion.form 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onSubmit={handleSubmit}
              className="space-y-8"
            >
              <div className="flex items-center gap-4 mb-8">
                <button 
                  type="button"
                  onClick={() => setCategory(null)}
                  className="text-white/60 hover:text-white transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest"
                >
                  <X className="w-4 h-4" /> Cambiar Categoría
                </button>
                <div className="h-4 w-px bg-white/20" />
                <span className="text-enterprise-accent font-black uppercase tracking-widest text-sm">Registrando en {category}</span>
              </div>

              {isAmexOrStock && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-black text-enterprise-accent uppercase tracking-[0.2em] ml-1">
                          {category === 'AMEX' ? 'Fecha' : 'Fecha Ingreso'}
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                          <input 
                            type="date"
                            name="fecha"
                            value={formData.fecha}
                            onChange={handleInputChange}
                            className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 pl-12 pr-4 text-white font-bold focus:ring-4 focus:ring-enterprise-accent/20 transition-all"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-black text-enterprise-accent uppercase tracking-[0.2em] ml-1">Cargo (MXN)</label>
                        <div className="relative">
                          <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                          <input 
                            type="number"
                            name="cargo"
                            value={formData.cargo}
                            onChange={handleInputChange}
                            placeholder="0.00"
                            className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 pl-12 pr-4 text-white font-bold focus:ring-4 focus:ring-enterprise-accent/20 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black text-enterprise-accent uppercase tracking-[0.2em] ml-1">
                        {category === 'AMEX' ? 'Concepto' : 'Concepto (Modelo/Talla)'}
                      </label>
                      <input 
                        required
                        name="concepto"
                        value={formData.concepto}
                        onChange={handleInputChange}
                        placeholder={category === 'AMEX' ? "Ej. Compra StockX / Insumos" : "Ej. Jordan 1 Retro High - 27.5mx"}
                        className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 px-6 text-white font-bold focus:ring-4 focus:ring-enterprise-accent/20 transition-all placeholder:text-white/20"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-white/5 border border-white/20 rounded-2xl">
                      <span className="text-white text-xs font-bold uppercase tracking-widest">
                        {category === 'AMEX' ? '¿Estatus Pendiente?' : '¿Estatus Pendiente? (Por Recibir)'}
                      </span>
                      <button 
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, pendiente: !prev.pendiente }))}
                        className={cn(
                          "w-12 h-6 rounded-full transition-all relative",
                          formData.pendiente ? "bg-enterprise-accent shadow-[0_0_15px_rgba(6,182,212,0.5)]" : "bg-white/20"
                        )}
                      >
                        <div className={cn(
                          "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                          formData.pendiente ? "left-7" : "left-1"
                        )} />
                      </button>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black text-enterprise-accent uppercase tracking-[0.2em] ml-1">
                        {category === 'AMEX' ? 'Notas Generales' : 'Notas del Producto'}
                      </label>
                      <textarea 
                        name="notas"
                        value={formData.notas}
                        onChange={handleInputChange}
                        rows={2}
                        placeholder={category === 'AMEX' ? "Observaciones generales..." : "Estado de la caja, accesorios, etc."}
                        className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 px-6 text-white font-medium focus:ring-4 focus:ring-enterprise-accent/20 transition-all resize-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-black text-enterprise-accent uppercase tracking-[0.2em] ml-1">
                          {category === 'AMEX' ? 'Valor Dólares (USD)' : 'Costo USA (USD)'}
                        </label>
                        <div className="relative">
                          <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                          <input 
                            type="number"
                            name="valorUSD"
                            value={formData.valorUSD}
                            onChange={handleInputChange}
                            placeholder="0.00"
                            className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 pl-12 pr-4 text-white font-bold focus:ring-4 focus:ring-enterprise-accent/20 transition-all"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-black text-enterprise-accent uppercase tracking-[0.2em] ml-1">Tipo de Cambio</label>
                        <input 
                          type="number"
                          step="0.01"
                          name="tipoCambio"
                          value={formData.tipoCambio}
                          onChange={handleInputChange}
                          className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 px-6 text-white font-bold focus:ring-4 focus:ring-enterprise-accent/20 transition-all"
                        />
                      </div>
                    </div>

                    {totalMxn > 0 && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-6 bg-enterprise-accent/10 border border-enterprise-accent/30 rounded-3xl flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <Calculator className="w-5 h-5 text-enterprise-accent" />
                          <span className="text-white/80 text-xs font-bold uppercase tracking-widest">Total a cargar:</span>
                        </div>
                        <span className="text-2xl font-display font-black text-enterprise-accent">
                          ${totalMxn.toLocaleString('es-MX', { minimumFractionDigits: 2 })} MXN
                        </span>
                      </motion.div>
                    )}

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-black text-enterprise-accent uppercase tracking-[0.2em] ml-1">
                        {category === 'AMEX' ? 'Notas para Contador' : 'Notas Contador (Fiscal)'}
                      </label>
                      <div className="p-1 bg-gradient-to-br from-enterprise-accent/30 to-transparent rounded-[20px]">
                        <textarea 
                          name="notasContador"
                          value={formData.notasContador}
                          onChange={handleInputChange}
                          rows={4}
                          placeholder={category === 'AMEX' ? "Instrucciones fiscales para Mario..." : "Referencia de factura o pedimento..."}
                          className="w-full bg-white/10 border border-white/10 rounded-[18px] py-4 px-6 text-white font-medium focus:ring-4 focus:ring-enterprise-accent/20 transition-all resize-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Placeholder for other categories */}
              {!isAmexOrStock && (
                <div className="py-20 text-center space-y-4">
                  <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto text-white/20">
                    <FileText className="w-10 h-10" />
                  </div>
                  <p className="text-white/40 font-bold uppercase tracking-widest text-sm">Formulario de {category} en desarrollo...</p>
                </div>
              )}

              <div className="pt-8 border-t border-white/10 flex justify-end gap-4">
                <button 
                  type="button"
                  onClick={onClose}
                  className="px-8 py-4 rounded-2xl text-white font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="px-12 py-4 bg-enterprise-accent text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-enterprise-accent/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  Guardar Registro
                </button>
              </div>
            </motion.form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
