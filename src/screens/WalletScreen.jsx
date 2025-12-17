import React, { useState, useEffect } from 'react';
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getUserLoans, getUserProfile, payInstallment } from '../Firebase';

const WalletScreen = ({ onNavigate }) => {
  const [activeLoan, setActiveLoan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [payCount, setPayCount] = useState(1);
  const [processing, setProcessing] = useState(false);

  const loadData = async () => {
    const auth = getAuth();
    if (auth.currentUser) {
        const result = await getUserLoans(auth.currentUser.uid);
        if (result.success && result.data.length > 0) {
             const activeDebt = result.data.find(loan => loan.status === 'approved' && (loan.installmentsPaid || 0) < loan.installments);
             setActiveLoan(activeDebt || null);
             setPayCount(1);
        } else {
             setActiveLoan(null);
        }
    }
    setLoading(false);
  };

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
        if(user) loadData();
    });
    return () => unsubscribe();
  }, []);

  const calculateInstallment = (amount, installments) => (amount * (0.025 * Math.pow(1.025, installments))) / (Math.pow(1.025, installments) - 1);
  const installmentValue = activeLoan ? calculateInstallment(activeLoan.amount, activeLoan.installments) : 0;
  const paidCount = activeLoan?.installmentsPaid || 0;
  const remainingInstallments = activeLoan ? activeLoan.installments - paidCount : 0;
  const totalDebt = installmentValue * remainingInstallments;
  const totalOperationValue = installmentValue * payCount;

  const handlePayMultiple = async () => {
      if (!activeLoan) return;
      if (!window.confirm(`Confirmar pagamento de ${payCount} parcela(s)?\nTotal: ${totalOperationValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`)) return;

      setProcessing(true);
      const auth = getAuth();
      try {
          for (let i = 0; i < payCount; i++) {
              const userProfile = await getUserProfile(auth.currentUser.uid);
              const result = await payInstallment(auth.currentUser.uid, activeLoan.id, userProfile.data.balance, installmentValue);
              if (!result.success) { alert(`Erro na parcela ${i + 1}: ${result.error}`); break; }
          }
          alert("Pagamento realizado com sucesso!");
          await loadData(); 
      } catch (error) { alert("Erro no processo: " + error.message); }
      setProcessing(false);
  };

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-fade-in pb-24 overflow-y-auto no-scrollbar">
       <div className="pt-10 pb-8 px-6 rounded-b-[2rem] shadow-lg relative z-10 mb-[-30px] bg-slate-900">
          <div className="flex justify-between items-center mb-6">
             <button onClick={() => onNavigate('dashboard')} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"><ChevronLeft size={20}/></button>
             <h2 className="text-lg font-bold text-white">Minha Carteira</h2>
             <div className="w-10"></div>
          </div>
          <div className="text-center mb-4">
             <p className="text-white/60 text-xs font-medium uppercase tracking-wider mb-1">Saldo Devedor Restante</p>
             <h2 className="text-4xl font-bold text-white tracking-tight">{loading ? "..." : totalDebt.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</h2>
             {!loading && activeLoan && <div className="inline-flex items-center gap-2 mt-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md"><span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span><span className="text-[10px] text-white font-bold">Contrato Ativo</span></div>}
          </div>
       </div>
       <div className="px-6 relative z-20 space-y-6 mt-10">
          {activeLoan ? (
            <>
                <div className="bg-white rounded-3xl p-6 premium-shadow border border-gray-100">
                    <div className="flex justify-between items-center mb-6"><h3 className="font-bold text-slate-800">Pagamento</h3><span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">Em dia</span></div>
                    <div className="flex items-center justify-between mb-6 bg-gray-50 p-4 rounded-2xl">
                        <span className="text-sm font-medium text-gray-500">Pagar quantas?</span>
                        <div className="flex items-center gap-4 bg-white px-2 py-1 rounded-xl shadow-sm border border-gray-100">
                            <button onClick={() => setPayCount(c => Math.max(1, c - 1))} className="w-8 h-8 flex items-center justify-center text-slate-900 font-bold hover:bg-gray-100 rounded-lg">-</button>
                            <span className="font-bold text-lg w-4 text-center">{payCount}</span>
                            <button onClick={() => setPayCount(c => Math.min(remainingInstallments, c + 1))} className="w-8 h-8 flex items-center justify-center text-slate-900 font-bold hover:bg-gray-100 rounded-lg">+</button>
                        </div>
                    </div>
                    <div className="space-y-3 mb-6">
                        <div className="flex justify-between text-sm"><span className="text-gray-400">Parcelas selecionadas</span><span className="font-bold text-slate-900">{paidCount + 1} até {paidCount + payCount}</span></div>
                        <div className="flex justify-between text-sm"><span className="text-gray-400">Valor Unitário</span><span className="font-bold text-slate-900">{installmentValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span></div>
                        <div className="h-px bg-gray-100 my-2"></div>
                        <div className="flex justify-between items-end"><span className="text-gray-400 font-bold text-xs uppercase">Total a Pagar</span><span className="font-bold text-xl text-slate-900">{totalOperationValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span></div>
                    </div>
                    <button onClick={handlePayMultiple} disabled={processing} className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 ${processing ? 'bg-gray-400 cursor-not-allowed' : 'bg-slate-900 hover:bg-slate-800'}`}>{processing ? 'Processando...' : `Pagar ${payCount > 1 ? 'Tudo' : 'Parcela'}`} <ChevronRight size={18}/></button>
                    
                    {payCount > 1 && (
                        <p className="text-[10px] text-center text-gray-400 mt-4">
                            *Pagamento adiantado processado. O desconto de juros será aplicado na próxima fatura (em breve).
                        </p>
                    )}
                </div>
                <div className="flex justify-between px-4 text-xs text-gray-400"><span>Contrato: #{activeLoan.id.slice(0, 8)}</span><span>Restam: {remainingInstallments}x</span></div>
                
                <button 
                    onClick={() => onNavigate('loans-history')}
                    className="w-full mt-6 py-3 text-xs font-bold text-slate-500 hover:text-slate-800 border border-transparent hover:border-slate-200 rounded-xl transition-all"
                >
                    Ver histórico de contratos quitados
                </button>
            </>
          ) : (
             <div className="text-center py-10 opacity-50">
                <p>{loading ? "Buscando..." : "Você não possui dívidas pendentes."}</p>
                <button 
                    onClick={() => onNavigate('loans-history')}
                    className="mt-4 text-xs text-blue-600 font-bold hover:underline"
                >
                    Ver contratos antigos
                </button>
             </div>
          )}
       </div>
    </div>
  );
};

export default WalletScreen;