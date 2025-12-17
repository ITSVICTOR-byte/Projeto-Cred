import React, { useState } from 'react';
import { getAuth } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import { ChevronLeft, Key, DollarSign, QrCode, Plus } from 'lucide-react';
import { db, getUserProfile, addTransaction, sendPixTransfer } from '../Firebase';

const PixScreen = ({ onNavigate }) => {
  const [mode, setMode] = useState('pay');
  const [key, setKey] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  // Auxiliares no topo (Boa prática)
  const handleAmountChange = (e) => {
    let value = e.target.value.replace(/\D/g, "");
    const options = { minimumFractionDigits: 2 };
    const result = new Intl.NumberFormat("pt-BR", options).format(parseFloat(value) / 100);
    if (value === "") setAmount("");
    else setAmount("R$ " + result);
  };

  const getRawValue = () => {
      if(!amount) return 0;
      return parseFloat(amount.replace("R$", "").replace(/\./g, "").replace(",", ".").trim());
  };

  const handleSendPix = async () => {
    const value = getRawValue();
    if (!amount || !key) return alert("Preencha a chave e o valor.");
    if (isNaN(value) || value <= 0) return alert("Valor inválido.");

    setLoading(true);
    const auth = getAuth();
    
    const result = await sendPixTransfer(auth.currentUser.uid, key, value);
    setLoading(false);

    if (result.success) {
        const now = new Date();
        const receipt = {
            amount: value,
            receiverName: result.receiverName,
            senderName: result.senderName,
            key: key,
            id: result.transactionId || "AUT-" + Math.random().toString(36).substr(2, 9).toUpperCase(),
            date: now.toLocaleDateString('pt-BR'),
            time: now.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'})
        };
        onNavigate('pix-receipt', receipt);
    } else {
        alert("Erro: " + result.error);
    }
  };

  const handleReceivePix = async () => {
      setLoading(true);
      const auth = getAuth();
      const value = 1000;
      
      const profile = await getUserProfile(auth.currentUser.uid);
      const userRef = doc(db, "users", auth.currentUser.uid);
      await updateDoc(userRef, { balance: profile.data.balance + value });
      
      await addTransaction(auth.currentUser.uid, 'in', 'Pix Recebido', value);
      
      setLoading(false);
      alert(`Você recebeu R$ ${value},00!`);
      onNavigate('dashboard');
  };

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-slide-up pb-safe relative">
       <div className="pt-10 pb-8 px-6 bg-slate-900 rounded-b-[2rem] shadow-lg mb-[-30px] relative z-10">
          <div className="flex justify-between items-center mb-6">
             <button onClick={() => onNavigate('dashboard')} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"><ChevronLeft size={20}/></button>
             <h2 className="text-lg font-bold text-white">Área Pix</h2>
             <div className="w-10"></div>
          </div>
          <div className="flex bg-slate-800 p-1 rounded-xl">
              <button onClick={() => setMode('pay')} className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${mode === 'pay' ? 'bg-yellow-500 text-slate-900' : 'text-gray-400 hover:text-white'}`}>Transferir</button>
              <button onClick={() => setMode('receive')} className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${mode === 'receive' ? 'bg-yellow-500 text-slate-900' : 'text-gray-400 hover:text-white'}`}>Receber</button>
          </div>
       </div>
       <div className="flex-1 px-6 pt-12 overflow-y-auto">
           {mode === 'pay' ? (
               <div className="space-y-6 animate-fade-in">
                   <div className="bg-white p-6 rounded-3xl premium-shadow">
                       <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Chave Pix</label>
                       <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100 mb-4">
                           <Key className="text-yellow-500" size={20}/>
                           <input value={key} onChange={e => setKey(e.target.value)} placeholder="CPF, E-mail ou Celular" className="bg-transparent w-full outline-none text-slate-900 font-bold"/>
                       </div>
                       <label className="text-xs font-bold text-gray-400 uppercase mb-2 block">Valor</label>
                       <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                           <DollarSign className="text-yellow-500" size={20}/>
                           <input type="text" value={amount} onChange={handleAmountChange} placeholder="R$ 0,00" className="bg-transparent w-full outline-none text-slate-900 font-bold text-xl"/>
                       </div>
                   </div>
                   <button onClick={handleSendPix} disabled={loading} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold shadow-lg active:scale-95 transition-transform">
                       {loading ? 'Enviando...' : 'Confirmar Transferência'}
                   </button>
               </div>
           ) : (
               <div className="flex flex-col items-center animate-fade-in text-center space-y-6">
                   <div className="bg-white p-8 rounded-3xl premium-shadow border border-gray-100"><QrCode size={180} className="text-slate-900"/></div>
                   <div><h3 className="font-bold text-slate-900 text-lg">Seu QR Code</h3><p className="text-gray-400 text-sm">Compartilhe para receber pagamentos</p></div>
                   <button onClick={handleReceivePix} disabled={loading} className="w-full bg-emerald-500 text-white py-4 rounded-xl font-bold shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"><Plus size={20}/> {loading ? 'Processando...' : 'Simular Depósito de R$ 1.000'}</button>
                   <p className="text-[10px] text-gray-400">*Botão de simulação para testes (Add money)</p>
               </div>
           )}
       </div>
    </div>
  );
};

export default PixScreen;