import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, DollarSign, Package } from 'lucide-react';
import { VentaData } from '../types';
import { cn } from '../lib/utils';

interface ProductPreviewModalProps {
  product: VentaData | null;
  onClose: () => void;
}

export default function ProductPreviewModal({ product, onClose }: ProductPreviewModalProps) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[11000] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-white/30 backdrop-blur-2xl border border-white/20 rounded-[40px] shadow-2xl max-w-lg w-full overflow-hidden relative"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-enterprise-primary hover:bg-white/40 transition-all z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          {/* Image Section */}
          <div className="relative group mb-8">
            <div className="aspect-square rounded-3xl overflow-hidden border-4 border-white/50 shadow-2xl bg-slate-100">
              <img 
                src={product.urlImagen || 'https://via.placeholder.com/400?text=ConceptosAI'} 
                alt={product.articulo}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-enterprise-primary rounded-2xl flex items-center justify-center text-white shadow-xl border-4 border-white/30">
              <Package className="w-8 h-8" />
            </div>
          </div>

          {/* Info Section */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-display font-bold text-enterprise-primary uppercase tracking-tight mb-2">
              {product.articulo}
            </h2>
            <div className={cn(
              "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em]",
              product.entregado === 'SI' ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"
            )}>
              <div className={cn(
                "w-2 h-2 rounded-full",
                product.entregado === 'SI' ? "bg-green-500 animate-pulse" : "bg-orange-500"
              )} />
              {product.entregado === 'SI' ? 'ENTREGADO' : 'PENDIENTE DE ENTREGA'}
            </div>
          </div>

          {/* Financials Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white/40 backdrop-blur-md p-6 rounded-3xl border border-white/20 text-center">
              <p className="text-[10px] font-black text-enterprise-secondary uppercase tracking-widest mb-1">Utilidad</p>
              <p className="text-2xl font-display font-bold text-enterprise-accent">
                ${product.utilidad.toLocaleString()}
              </p>
            </div>
            <div className="bg-white/40 backdrop-blur-md p-6 rounded-3xl border border-white/20 text-center">
              <p className="text-[10px] font-black text-enterprise-secondary uppercase tracking-widest mb-1">Precio Venta</p>
              <p className="text-2xl font-display font-bold text-enterprise-primary">
                ${product.precioVenta.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4">
            <button 
              onClick={onClose}
              className="flex-1 py-4 bg-white/50 backdrop-blur-md border border-white/30 rounded-2xl font-black text-enterprise-primary uppercase tracking-widest hover:bg-white/70 transition-all"
            >
              Cerrar
            </button>
            {product.entregado === 'NO' && (
              <button className="flex-1 py-4 bg-enterprise-primary text-white rounded-2xl font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                Confirmar
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
