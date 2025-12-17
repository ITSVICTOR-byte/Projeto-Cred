import React from 'react';
import { User, FileText, Mail, Smartphone, DollarSign, ChevronLeft } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';

const RegisterStep1 = ({ onNavigate, data, setData }) => (
  <div className="absolute inset-0 z-50 bg-slate-900 flex flex-col animate-slide-up">
    <div className="px-6 pt-12 pb-6 flex items-center justify-between border-b border-white/5">
       <button onClick={() => onNavigate('login')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10"><ChevronLeft/></button>
       <div className="flex flex-col items-end">
          <span className="text-yellow-500 text-xs font-bold uppercase tracking-widest">Passo 1 de 3</span>
          <span className="text-white font-bold text-lg">Dados Pessoais</span>
       </div>
    </div>
    <div className="flex-1 overflow-y-auto px-6 py-8">
       <div className="space-y-5">
          <Input dark label="Nome Completo" icon={User} placeholder="Como no seu RG" value={data.name} onChange={(e) => setData({ ...data, name: e.target.value })} />
          <Input dark label="CPF" icon={FileText} placeholder="000.000.000-00" />
          <Input dark label="E-mail" icon={Mail} placeholder="seu@email.com" value={data.email} onChange={(e) => setData({ ...data, email: e.target.value })} />
          <Input dark label="Celular" icon={Smartphone} placeholder="(00) 90000-0000" />
       </div>
    </div>
    <div className="p-6 border-t border-white/5 bg-slate-900"><Button onClick={() => onNavigate('register2')} variant="accent">Continuar</Button></div>
  </div>
);

export default RegisterStep1;