import React, { useState, useEffect } from 'react';
import { getAuth } from "firebase/auth";
import { ChevronLeft, Download, FileText, ArrowUp, ArrowDown } from 'lucide-react';
import { getRecentTransactions, getUserProfile } from '../Firebase';
import Card from '../components/Card';

const StatementScreen = ({ onNavigate }) => {
  const [transactions, setTransactions] = useState([]);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const auth = getAuth();

  useEffect(() => {
    if (auth.currentUser) {
        getRecentTransactions(auth.currentUser.uid).then(result => {
            if (result.success) setTransactions(result.data);
        });
        getUserProfile(auth.currentUser.uid).then(result => {
            if (result.success) setUserData(result.data);
            setLoading(false);
        });
    }
  }, []);

  const handleShare = async () => {
    try {
        await Share.share({
            title: 'Comprovante CredFácil',
            text: `
            ✅ *TRANSFERÊNCIA REALIZADA*
            Valor: ${data.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}

            Para: ${data.receiverName}
            De: ${data.senderName}
            Data: ${data.date} às ${data.time}
            ID: ${data.id}

            Enviado via CredFácil App
            `,
            dialogTitle: 'Compartilhar Comprovante',
        });
    } catch (error) {
        console.log("Compartilhamento cancelado");
    }
};

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-fade-in pb-safe relative">
        <div className="bg-slate-900 p-6 pt-10 pb-8 rounded-b-3xl shadow-lg relative z-10 print:hidden">
            <div className="flex justify-between items-center mb-4">
                <button onClick={() => onNavigate('dashboard')} className="text-white"><ChevronLeft /></button>
                <h2 className="text-xl font-bold text-white">Extrato Completo</h2>
                <button onClick={handleDownload} className="text-white bg-white/10 p-2 rounded-full hover:bg-white/20"><Download size={20}/></button>
            </div>
        </div>

        <div className="hidden print:block p-8 border-b border-gray-200 mb-4">
            <div className="flex justify-between items-center mb-6"><h1 className="text-2xl font-bold text-slate-900">Extrato de Conta</h1><span className="text-sm text-gray-500">{new Date().toLocaleDateString()}</span></div>
            <div className="text-sm text-gray-600"><p><strong>Cliente:</strong> {userData?.name || 'Cliente'}</p><p><strong>E-mail:</strong> {userData?.email}</p><p><strong>Instituição:</strong> CredFácil Pagamentos S.A.</p></div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 print:overflow-visible">
            {loading ? <p className="text-center text-gray-400 mt-10">Carregando...</p> : 
             transactions.length > 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden print:shadow-none print:border-none">
                    <div className="divide-y divide-gray-50">
                        {transactions.map((t) => (
                            <div key={t.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors print:px-0 print:py-2">
                               <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 print:hidden ${t.type === 'in' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                                    {t.type === 'in' ? <ArrowUp size={18} /> : <ArrowDown size={18} />}
                               </div>
                               <div className="flex-1">
                                   <p className="font-bold text-sm text-slate-800">{t.label}</p>
                                   <p className="text-xs text-gray-400">{t.formattedDate} às {t.formattedTime}</p>
                               </div>
                               <span className={`font-bold text-sm whitespace-nowrap ${t.type === 'in' ? 'text-emerald-600' : 'text-slate-800'}`}>
                                    {t.type === 'in' ? '+' : '-'} {t.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                               </span>
                            </div>
                        ))}
                    </div>
                </div>
             ) : (
                <div className="flex flex-col items-center justify-center mt-20 opacity-50"><FileText size={48} className="text-gray-300 mb-4"/><p className="text-gray-400 text-sm">Nenhuma movimentação.</p></div>
             )
            }
            <div className="hidden print:block text-center text-[10px] text-gray-400 mt-8 pt-4 border-t border-gray-100">Este documento é um extrato simples para conferência. ID do Usuário: {auth.currentUser?.uid}</div>
        </div>
        <style>{` @media print { body * { visibility: hidden; } .animate-fade-in, .animate-fade-in * { visibility: visible; } .animate-fade-in { position: absolute; left: 0; top: 0; width: 100%; height: auto; background: white; overflow: visible; } .print\\:hidden { display: none !important; } .print\\:block { display: block !important; } .print\\:shadow-none { box-shadow: none !important; } .print\\:border-none { border: none !important; } p, span, h1, h2 { color: black !important; } } `}</style>
    </div>
  );
};

export default StatementScreen;