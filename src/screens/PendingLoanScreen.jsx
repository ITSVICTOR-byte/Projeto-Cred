import React from 'react';
import { Clock, Mail } from 'lucide-react';
import Button from '../components/Button';

const PendingLoanScreen = ({ onNavigate }) => (
    <div className="absolute inset-0 z-50 bg-slate-900 flex flex-col items-center justify-center px-8 text-center animate-fade-in">
        <div className="relative mb-10">
            <div className="absolute inset-0 bg-yellow-500/20 rounded-full animate-ping"></div>
            <div className="relative w-28 h-28 bg-slate-800 rounded-full flex items-center justify-center border-2 border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.3)]">
                <Clock className="text-yellow-500 animate-pulse" size={48} />
            </div>
        </div>
        <h2 className="text-3xl font-bold text-white mb-3">Em Análise</h2>
        <p className="text-gray-400 text-sm mb-10 leading-relaxed max-w-[300px]">Sua solicitação foi recebida e está sendo avaliada pela nossa mesa de crédito.</p>
        <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-6 mb-10 flex gap-4 items-start text-left shadow-sm">
            <div className="w-10 h-10 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500 shrink-0"><Mail size={20} /></div>
            <div><h4 className="text-sm font-bold text-white uppercase tracking-wide mb-1">Notificação</h4><p className="text-xs text-gray-400 leading-relaxed">O resultado da análise chegará no seu <strong>e-mail</strong> e via notificação push.</p></div>
        </div>
        <Button onClick={() => onNavigate('dashboard')} variant="ghost" className="w-full border-white/20 text-white hover:bg-white/10">Voltar ao Dashboard</Button>
    </div>
);

export default PendingLoanScreen;