import React, { useState } from 'react';
import { getAuth } from "firebase/auth";
import { ChevronRight, X, Calendar } from 'lucide-react';
import { createLoanRequest } from '../Firebase';
import Button from '../components/Button';

const NewLoanScreen = ({ onNavigate }) => {
  const [amount, setAmount] = useState(6400);
  const [installments, setInstallments] = useState(6);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState('05');
  const [loading, setLoading] = useState(false);
  const auth = getAuth();

  const installmentValue = (amount * (0.025 * Math.pow(1.025, installments))) / (Math.pow(1.025, installments) - 1);
  const totalValue = installmentValue * installments;

  const handleLoanRequest = async () => {
    if (!auth.currentUser) return;
    setLoading(true);
    const result = await createLoanRequest(auth.currentUser.uid, amount, installments, selectedDate);
    setLoading(false);
    if (result.success) onNavigate('pending-loan');
    else alert("Erro ao solicitar: " + result.error);
  };

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-slide-up pb-safe relative">
        <div className="px-6 pt-12 pb-4 flex items-center justify-between relative z-10">
            <button onClick={() => onNavigate('dashboard')} className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-600 hover:text-slate-900"><X size={20}/></button>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">NOVA SIMULAÇÃO</span>
            <div className="w-10"></div>
        </div>
        <div className="flex-1 flex flex-col px-6 pb-6 overflow-y-auto no-scrollbar">
            <div className="text-center mt-4 mb-8">
                <p className="text-gray-400 text-sm font-medium mb-2">Quanto você quer?</p>
                <div className="flex justify-center items-baseline text-slate-900"><span className="text-2xl font-bold mr-1">R$</span><span className="text-6xl font-black tracking-tighter">{amount}</span></div>
            </div>
            <div className="bg-white rounded-3xl p-6 premium-shadow mb-8">
                <input type="range" min="500" max="10000" step="100" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" />
                <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase mt-2"><span>R$ 500</span><span>R$ 10k</span></div>
            </div>
            <div className="mb-6">
                <p className="text-gray-500 font-bold text-sm mb-3 ml-1">Em quantas vezes?</p>
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                    {[3, 6, 12, 18, 24].map(num => (
                        <button key={num} onClick={() => setInstallments(num)} className={`min-w-[80px] py-4 rounded-2xl border flex flex-col items-center justify-center transition-all ${installments === num ? `bg-slate-900 text-white border-transparent shadow-lg transform scale-105` : 'bg-white border-gray-200 text-gray-500 hover:border-slate-400'}`}><span className="text-lg font-bold">{num}x</span></button>
                    ))}
                </div>
            </div>
            <div className="mb-auto">
                <p className="text-gray-500 font-bold text-sm mb-3 ml-1">Primeiro vencimento</p>
                <button onClick={() => setShowCalendar(true)} className="w-full bg-white border border-gray-200 rounded-2xl p-4 flex items-center justify-between shadow-sm active:scale-98 transition-transform hover:border-slate-400 group">
                    <div className="flex items-center gap-3"><div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-900 group-hover:bg-slate-200 transition-colors"><Calendar size={18} /></div><div className="text-left"><p className="text-xs text-gray-400 font-bold uppercase">Data Escolhida</p><p className="text-slate-800 font-bold">{selectedDate} de Dezembro</p></div></div><ChevronRight className="rotate-90 text-gray-300" size={16} />
                </button>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-200/50">
                <div className="flex justify-between items-end mb-4">
                    <div><p className="text-xs text-gray-400 font-bold uppercase">Parcela</p><p className="text-2xl font-black text-slate-900">{installmentValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p></div>
                    <div className="text-right"><p className="text-xs text-gray-400 font-bold uppercase">Total</p><p className="text-sm font-bold text-gray-600">{totalValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p></div>
                </div>
                <Button onClick={handleLoanRequest} className="relative">{loading ? "Processando..." : "Solicitar Empréstimo"}</Button>
            </div>
        </div>
        {showCalendar && (
            <div className="absolute inset-0 z-50">
                <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={() => setShowCalendar(false)}></div>
                <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[2.5rem] p-6 animate-slide-up shadow-2xl">
                    <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-8"></div>
                    <h3 className="text-lg font-bold text-slate-800 mb-6 text-center">Escolha o vencimento</h3>
                    <div className="grid grid-cols-4 gap-4 mb-8">
                        {['05', '10', '15', '20', '25', '30'].map(day => (
                            <button key={day} onClick={() => setSelectedDate(day)} className={`aspect-square rounded-2xl border flex flex-col items-center justify-center transition-all ${selectedDate === day ? `bg-slate-900 text-white border-transparent shadow-md` : 'border-gray-100 text-gray-400 hover:bg-gray-50'}`}><span className="text-xs opacity-70">Dia</span><span className="text-lg font-bold">{day}</span></button>
                        ))}
                    </div>
                    <Button onClick={() => setShowCalendar(false)}>Confirmar Data</Button>
                </div>
            </div>
        )}
    </div>
  );
};

export default NewLoanScreen;