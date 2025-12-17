import React, { useState, useEffect } from 'react';
import { getAuth } from "firebase/auth";
import { ChevronLeft, FileText } from 'lucide-react';
import { getUserLoans } from '../Firebase';

const LoansHistoryScreen = ({ onNavigate }) => {
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const auth = getAuth();

  useEffect(() => {
    if (auth.currentUser) {
      getUserLoans(auth.currentUser.uid).then(result => {
        if (result.success) {
            const finished = result.data.filter(loan => 
                (loan.installmentsPaid >= loan.installments) || loan.status === 'completed'
            );
            setLoans(finished);
        }
        setLoading(false);
      });
    }
  }, []);

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-slide-up pb-safe">
        <div className="bg-slate-900 p-6 pt-10 pb-8 rounded-b-3xl shadow-lg relative z-10">
            <div className="flex justify-between items-center mb-4">
                <button onClick={() => onNavigate('wallet')} className="text-white"><ChevronLeft /></button>
                <h2 className="text-xl font-bold text-white">Histórico de Contratos</h2>
                <div className="w-6"></div>
            </div>
        </div>
        <div className="p-6 space-y-4 flex-1 overflow-y-auto">
            {loading ? <p className="text-center text-gray-400 mt-10">Carregando...</p> : 
             loans.length > 0 ? (
                loans.map(loan => (
                    <div key={loan.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 opacity-75">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded uppercase">Quitado</span>
                                <p className="text-xs text-gray-400 mt-2">Contrato #{loan.id.substring(0,6)}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-lg font-bold text-slate-800">R$ {loan.amount.toLocaleString('pt-BR')}</p>
                                <p className="text-xs text-gray-500">{loan.installments}x parcelas (Pagas)</p>
                            </div>
                        </div>
                    </div>
                ))
             ) : (
                <div className="flex flex-col items-center justify-center mt-20 opacity-50">
                    <FileText size={48} className="text-gray-300 mb-4"/>
                    <p className="text-gray-400 text-sm">Nenhum contrato antigo.</p>
                </div>
             )
            }
        </div>
    </div>
  );
};

export default LoansHistoryScreen;