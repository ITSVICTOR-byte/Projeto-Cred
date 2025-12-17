import React from 'react';
import { Clock, Mail } from 'lucide-react';
import Button from '../components/Button';

const PendingAccountScreen = ({ onNavigate }) => (
  <div className="absolute inset-0 z-50 bg-slate-900 flex flex-col items-center justify-center px-8 text-center animate-fade-in">
      <div className="relative mb-10">
          <div className="absolute inset-0 bg-yellow-500/20 rounded-full animate-ping"></div>
          <div className="relative w-28 h-28 bg-slate-800 rounded-full flex items-center justify-center border-2 border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.3)]">
              <Clock className="text-yellow-500 animate-pulse" size={48} />
          </div>
      </div>
      <h2 className="text-3xl font-bold text-white mb-3">Análise em Andamento</h2>
      <p className="text-gray-400 text-sm mb-10 leading-relaxed max-w-[300px]">Recebemos seus documentos. Nosso sistema de IA está validando seu perfil agora mesmo.</p>
      <Button onClick={() => onNavigate('login')} variant="ghost" className="w-full border-white/20 text-white hover:bg-white/10">Voltar ao Início</Button>
  </div>
);

export default PendingAccountScreen;