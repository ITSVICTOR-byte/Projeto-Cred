import React from 'react';
import { ChevronLeft, Shield, Camera, User } from 'lucide-react';
import Button from '../components/Button';

const RegisterStep3 = ({ onNavigate, onFinish }) => (
  <div className="absolute inset-0 z-50 bg-slate-900 flex flex-col animate-slide-up">
    <div className="px-6 pt-12 pb-6 flex items-center justify-between border-b border-white/5">
       <button onClick={() => onNavigate('register2')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10"><ChevronLeft/></button>
       <div className="flex flex-col items-end">
          <span className="text-yellow-500 text-xs font-bold uppercase tracking-widest">Passo 3 de 3</span>
          <span className="text-white font-bold text-lg">Validação</span>
       </div>
    </div>
    <div className="flex-1 overflow-y-auto px-6 py-8">
       <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl flex gap-3 mb-6">
          <Shield className="text-blue-400 shrink-0" size={20} />
          <p className="text-xs text-blue-200 leading-relaxed">Para sua segurança e cumprimento das normas do Banco Central, precisamos validar sua identidade.</p>
       </div>
       <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-700 rounded-2xl p-6 flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 hover:border-yellow-500/50 transition-all cursor-pointer group">
             <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-gray-400 group-hover:text-yellow-500 mb-3"><Camera size={20}/></div>
             <span className="font-bold text-white text-sm">Frente do RG/CNH</span>
          </div>
       </div>
    </div>
    <div className="p-6 border-t border-white/5 bg-slate-900"><Button onClick={onFinish} variant="success" className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold">CRIAR CONTA</Button></div>
  </div>
);

export default RegisterStep3;