import React, { useState, useEffect } from 'react';
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { 
  ChevronRight, Eye, EyeOff, Bell, Plus, QrCode, 
  Barcode, FileText, ArrowUp, ArrowDown 
} from 'lucide-react';
import { db, getRecentTransactions, getUserLoans } from '../Firebase'; // Note os dois pontos ..
import Card from '../components/Card';

const DashboardScreen = ({ onNavigate, balanceVisible, toggleBalance }) => {
  const [userData, setUserData] = useState({ name: '', balance: 0 });
  const [transactions, setTransactions] = useState([]);
  const [loadingTransactions, setLoadingTransactions] = useState(true);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        const userRef = doc(db, "users", user.uid);
        const unsubscribeSnapshot = onSnapshot(userRef, (docSnap) => {
          if (docSnap.exists()) setUserData(docSnap.data());
        });

        const fetchExtract = async () => {
            const result = await getRecentTransactions(user.uid);
            if (result.success) setTransactions(result.data);
            setLoadingTransactions(false);
        };
        fetchExtract();
        return () => unsubscribeSnapshot();
      }
    });
    return () => unsubscribeAuth();
  }, []);

  const firstName = userData.name ? userData.name.split(' ')[0] : 'Usuário';
  const userInitials = userData.name ? userData.name.substring(0, 2).toUpperCase() : 'US';

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-fade-in pb-24 overflow-y-auto no-scrollbar">
       <div className="pt-12 pb-10 px-6 rounded-b-[2.5rem] shadow-lg relative z-10 bg-slate-900">
          <div className="flex justify-between items-start mb-6">
             <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('profile')}>
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg border-2 border-white shadow-md text-slate-900 bg-yellow-500">
                  {userInitials}
                </div>
                <div>
                   <p className="text-white/60 text-xs font-medium">Olá, {firstName}</p>
                   <div className="flex items-center gap-1"><span className="text-white font-bold text-sm">Conta Premium</span><ChevronRight className="text-white/40" size={14} /></div>
                </div>
             </div>
             <div className="flex gap-3">
                <button onClick={toggleBalance} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 backdrop-blur-sm transition-colors">{balanceVisible ? <Eye size={18} /> : <EyeOff size={18} />}</button>
                <button onClick={() => onNavigate('alerts')} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 backdrop-blur-sm relative transition-colors"><Bell size={18} /><span className="absolute top-2.5 right-3 w-1.5 h-1.5 rounded-full bg-yellow-500"></span></button>
             </div>
          </div>
          <div className="mb-2">
             <p className="text-white/70 text-xs font-medium mb-1">Saldo Disponível</p>
             <h2 className="text-3xl font-bold text-white tracking-tight">
               {balanceVisible ? (userData.balance || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '••••••••'}
             </h2>
          </div>
       </div>
       
       <div className="mt-[-30px] px-6 relative z-20">
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
             <div onClick={async () => {
                const auth = getAuth();
                if (userData.balance < 0) { alert("Regularize sua conta."); return; }
                const result = await getUserLoans(auth.currentUser.uid);
                const hasActiveLoan = result.success && result.data.some(loan => loan.status === 'approved' && (loan.installmentsPaid || 0) < loan.installments);
                if (hasActiveLoan) { alert("Você já possui um empréstimo ativo."); onNavigate('wallet'); } 
                else { onNavigate('new-loan'); }
             }} className="flex flex-col items-center gap-2 min-w-[72px] group cursor-pointer active:scale-95 transition-transform">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-gray-50 text-slate-900"><Plus size={24} /></div>
                <span className="text-xs font-semibold text-gray-600">Simular</span>
             </div>
             
             <div onClick={() => onNavigate('pix')} className="flex flex-col items-center gap-2 min-w-[72px] cursor-pointer active:scale-95 transition-transform">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-gray-700 shadow-lg border border-gray-50"><QrCode size={24} /></div>
                <span className="text-xs font-semibold text-gray-600">Pix</span>
             </div>

             {/* Botão Pagar */}
             <div onClick={() => onNavigate('pay-bill')} className="flex flex-col items-center gap-2 min-w-[72px] cursor-pointer active:scale-95 transition-transform">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-gray-700 shadow-lg border border-gray-50"><Barcode size={24} /></div>
                <span className="text-xs font-semibold text-gray-600">Pagar</span>
             </div>

             {/* Botão Extrato */}
             <div onClick={() => onNavigate('statement')} className="flex flex-col items-center gap-2 min-w-[72px] cursor-pointer active:scale-95 transition-transform">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-gray-700 shadow-lg border border-gray-50"><FileText size={24} /></div>
                <span className="text-xs font-semibold text-gray-600">Extrato</span>
             </div>
          </div>
       </div>

       <div className="px-6 space-y-6 mt-4">
          <Card onClick={() => onNavigate('wallet')} className="hover:border-slate-300 transition-colors group">
             <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                   <div className="w-8 h-8 rounded-full flex items-center justify-center text-white bg-opacity-10 bg-slate-900"><span className="text-xs font-bold text-white">$</span></div>
                   <span className="font-bold text-slate-800 text-sm">Empréstimo Ativo</span>
                </div>
                <ChevronRight className="text-gray-300 group-hover:text-slate-900 transition-colors" size={16} />
             </div>
             <div className="pl-10">
                <p className="text-xs text-gray-400 font-medium">Confira suas parcelas</p>
                <div className="flex justify-between items-end mt-1">
                   <h3 className="text-lg font-bold text-slate-800">Acessar Carteira</h3>
                   <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-md hover:opacity-90">Ver</button>
                </div>
             </div>
          </Card>

          <div>
             <div className="flex justify-between items-end mb-3 ml-1">
                 <h3 className="font-bold text-slate-800 text-sm">Últimas Movimentações</h3>
                 <button onClick={() => onNavigate('statement')} className="text-xs font-bold hover:underline text-slate-900">Ver tudo</button>
             </div>
             <Card className="p-2 space-y-0 divide-y divide-gray-50 min-h-[100px]">
                {loadingTransactions ? (
                    <div className="p-4 text-center text-xs text-gray-400">Carregando histórico...</div>
                ) : transactions.length > 0 ? (
                    transactions.map((t) => (
                        <div key={t.id} className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-2xl transition-colors">
                           <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${t.type === 'in' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                                {t.type === 'in' ? <ArrowUp size={18} /> : <ArrowDown size={18} />}
                           </div>
                           <div className="flex-1">
                               <p className="font-bold text-sm text-slate-800">{t.label}</p>
                               <p className="text-xs text-gray-400">{t.formattedTime} • {t.formattedDate}</p>
                           </div>
                           <span className={`font-bold text-sm ${t.type === 'in' ? 'text-emerald-600' : 'text-slate-800'}`}>
                                {t.type === 'in' ? '+' : '-'} {t.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                           </span>
                        </div>
                    ))
                ) : (
                    <div className="p-4 text-center text-xs text-gray-400">Nenhuma movimentação encontrada.</div>
                )}
             </Card>
          </div>
       </div>
    </div>
  );
};

export default DashboardScreen;