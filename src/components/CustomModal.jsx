import React from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const CustomModal = ({ isOpen, close, title, message, type = 'info', onConfirm }) => {
  if (!isOpen) return null;

  // Configuração de cores e ícones baseada no tipo
  const styles = {
    success: { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-100', btn: 'bg-emerald-600 hover:bg-emerald-700' },
    error: { icon: XCircle, color: 'text-red-500', bg: 'bg-red-100', btn: 'bg-red-600 hover:bg-red-700' },
    warning: { icon: AlertTriangle, color: 'text-yellow-500', bg: 'bg-yellow-100', btn: 'bg-yellow-500 hover:bg-yellow-600' },
    info: { icon: Info, color: 'text-blue-500', bg: 'bg-blue-100', btn: 'bg-slate-900 hover:bg-slate-800' }
  };

  const currentStyle = styles[type] || styles.info;
  const IconComponent = currentStyle.icon;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Fundo Escuro com Blur */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={close} // Fecha se clicar fora
      ></div>

      {/* O Cartão do Modal */}
      <div className="relative bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl transform transition-all animate-scale-up">
        <button onClick={close} className="absolute top-4 right-4 text-gray-300 hover:text-gray-500">
            <X size={20} />
        </button>

        <div className="flex flex-col items-center text-center">
            {/* Ícone Grande */}
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${currentStyle.bg} ${currentStyle.color}`}>
                <IconComponent size={32} />
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                {message}
            </p>

            <div className="flex gap-3 w-full">
                {onConfirm && (
                    <button 
                        onClick={() => { onConfirm(); close(); }}
                        className="flex-1 py-3 rounded-xl font-bold text-slate-700 bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                        Cancelar
                    </button>
                )}
                <button 
                    onClick={close}
                    className={`flex-1 py-3 rounded-xl font-bold text-white shadow-lg transition-transform active:scale-95 ${currentStyle.btn}`}
                >
                    {onConfirm ? 'Confirmar' : 'Entendi'}
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CustomModal;