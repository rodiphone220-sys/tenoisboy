import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, X, RefreshCw, Image as ImageIcon, QrCode, Zap } from 'lucide-react';
import Swal from 'sweetalert2';
import { cn } from '../lib/utils';

interface OCRScannerProps {
  onClose: () => void;
  onResult: (result: any) => void;
}

export default function OCRScanner({ onClose, onResult }: OCRScannerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<'buscando' | 'enfocado'>('buscando');
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    async function startCamera() {
      try {
        const mediaStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' }
        });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
        
        // Simular enfoque inteligente después de 2.5 segundos
        setTimeout(() => {
          setStatus('enfocado');
          console.log("Enfoque listo: Listo para captura automática");
        }, 2500);

      } catch (err) {
        console.error("Error al abrir cámara: ", err);
        Swal.fire({
          title: 'Error de Cámara',
          text: 'No se pudo acceder a la cámara. Por favor, verifica los permisos.',
          icon: 'error',
          confirmButtonColor: '#00fbff'
        });
      }
    }

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = () => {
    // Simulación de captura y validación
    console.log("Imagen capturada y lista para procesar con IA");
    
    // Simular resultado aleatorio para el demo
    const found = Math.random() > 0.3;
    
    if (!found) {
      Swal.fire({
        title: 'Dispositivo No Reconocido',
        text: 'Los datos no coinciden con la base frecuente. ¿Deseas buscar imágenes similares en internet?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Buscar en la Red',
        confirmButtonColor: '#00fbff',
        background: 'rgba(255, 255, 255, 0.9)',
        backdrop: `blur(10px)`,
      }).then((result) => {
        if (result.isConfirmed) {
          window.open('https://www.google.com/search?q=dispositivo+logistica+industrial', '_blank');
        }
      });
    } else {
      onResult({ articulo: 'Producto Identificado', status: 'ENTREGADO' });
      Swal.fire({
        title: '¡Éxito!',
        text: 'Producto identificado y marcado como ENTREGADO.',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      });
      onClose();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[10000] bg-black flex flex-col items-center justify-center"
    >
      {/* Camera Preview */}
      <video 
        ref={videoRef}
        autoPlay 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      {/* Overlay UI */}
      <div className="absolute inset-0 flex flex-col items-center justify-between p-8">
        {/* Header */}
        <div className="w-full flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-enterprise-primary rounded-xl flex items-center justify-center text-white">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-white font-display font-bold text-lg">Lector OCR Inteligente</h3>
              <p className="text-enterprise-accent text-[10px] font-black uppercase tracking-widest">Conceptos AI MX</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Viewport */}
        <div className="relative w-full max-w-sm aspect-[3/4] flex items-center justify-center">
          {/* Scanning Frame */}
          <div 
            id="ocr-frame"
            className={cn(
              "absolute inset-0 border-4 rounded-[40px] transition-all duration-500",
              status === 'buscando' 
                ? "border-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.3)]" 
                : "border-[#00FFCC] shadow-[0_0_30px_rgba(0,255,204,0.5)] animate-pulse"
            )}
          >
            {/* Laser Line */}
            <motion.div 
              animate={{ top: ['10%', '90%', '10%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute left-4 right-4 h-0.5 bg-[#00FFCC] shadow-[0_0_10px_#00FFCC] z-10"
            />

            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-inherit rounded-tl-[40px]" />
            <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-inherit rounded-tr-[40px]" />
            <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-inherit rounded-bl-[40px]" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-inherit rounded-br-[40px]" />
          </div>

          {/* Status Label */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-black/50 backdrop-blur-md rounded-full border border-white/20">
            <p className={cn(
              "text-[10px] font-black uppercase tracking-[0.2em]",
              status === 'buscando' ? "text-orange-400" : "text-[#00FFCC]"
            )}>
              {status === 'buscando' ? 'Buscando Etiqueta...' : 'Enfoque Inteligente Listo'}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="w-full max-w-sm space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={handleCapture}
              className="flex flex-col items-center justify-center gap-2 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl text-white hover:bg-white/20 transition-all group"
            >
              <Camera className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Disparo Manual</span>
            </button>
            <button 
              onClick={() => {
                Swal.fire({
                  title: 'Modo Manual',
                  text: 'Carga una foto desde tu galería para procesar.',
                  icon: 'info',
                  confirmButtonColor: '#00fbff'
                });
              }}
              className="flex flex-col items-center justify-center gap-2 p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl text-white hover:bg-white/20 transition-all group"
            >
              <ImageIcon className="w-6 h-6 group-hover:scale-110 transition-transform" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Usar Fotos</span>
            </button>
          </div>

          <button 
            onClick={() => {
              Swal.fire({
                title: 'Conocimiento: Sin Etiqueta',
                text: 'Iniciando captura de contexto para identificación por IA visual.',
                icon: 'info',
                confirmButtonColor: '#00fbff'
              });
            }}
            className="w-full py-5 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl text-white font-black uppercase tracking-[0.2em] hover:bg-white/20 transition-all flex items-center justify-center gap-3"
          >
            <QrCode className="w-5 h-5" />
            Sin Etiqueta: Usar IA
          </button>
        </div>
      </div>
    </motion.div>
  );
}
