import React, { useState } from 'react';
import { getAuth } from "firebase/auth";
import { X, Barcode, DollarSign } from 'lucide-react';
import { payBill } from '../Firebase';

const PayBillScreen = ({ onNavigate }) => {
  const [barcode, setBarcode] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePay = async () => {
      if (!barcode || !amount) return alert("Preencha o código e o valor.");
      setLoading(true);
      const auth = getAuth();
      const result = await payBill(auth.currentUser.uid, barcode, parseFloat(amount));

      if (result.success) {
          const now = new Date();
          const receipt = {
              amount: parseFloat(amount),
              receiverName: "Beneficiário do Boleto",
              senderName: "Você",
              key: barcode,
              id: result.transactionId,
              date: now.toLocaleDateString('pt-BR'),
              time: now.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'})
          };
          onNavigate('pix-receipt', receipt);
      } else {
          alert("Erro: " + result.error);
      }
      setLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 animate-slide-up pb-safe relative">
       <div className="flex-1 relative flex flex-col items-center justify-center p-6">
           <button onClick={() => onNavigate('dashboard')} className="absolute top-10 left-6 text-white bg-black/20 p-2 rounded-full"><X/></button>
           <h2 className="text-white font-bold mb-8 text-center drop-shadow-md">Escaneie o QR Code<br/>ou Código de Barras</h2>
           <div className="w-64 h-64 border-2 border-white/50 rounded-3xl relative flex items-center justify-center">
               <div className="w-60 h-60 border border-yellow-500/50 rounded-2xl animate-pulse"></div>
               <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-yellow-500 -mt-1 -ml-1"></div>
               <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-yellow-500 -mt-1 -mr-1"></div>
               <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-yellow-500 -mb-1 -ml-1"></div>
               <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-yellow-500 -mb-1 -mr-1"></div>
           </div>
           <p className="text-white/50 text-xs mt-8">Posicione o código no centro</p>
       </div>
       <div className="bg-[#f3f4f6] rounded-t-[2.5rem] p-6 pb-8 animate-slide-up">
           <div className="w-12 h-1.5 bg-gray-300 rounded-full mx-auto mb-6"></div>
           <div className="space-y-4">
               <div>
                   <label className="text-xs font-bold text-gray-400 uppercase ml-1">Linha Digitável</label>
                   <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-200">
                       <Barcode className="text-slate-400" size={20}/>
                       <input value={barcode} onChange={e => setBarcode(e.target.value)} placeholder="0000.0000.0000.0000" className="bg-transparent w-full outline-none text-slate-900 font-bold text-sm"/>
                   </div>
               </div>
               <div>
                   <label className="text-xs font-bold text-gray-400 uppercase ml-1">Valor do Boleto</label>
                   <div className="flex items-center gap-3 bg-white p-3 rounded-xl border border-gray-200">
                       <DollarSign className="text-slate-400" size={20}/>
                       <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0,00" className="bg-transparent w-full outline-none text-slate-900 font-bold text-lg"/>
                   </div>
               </div>
               <button onClick={handlePay} disabled={loading} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold shadow-lg active:scale-95 transition-transform">
                   {loading ? 'Processando...' : 'Pagar Boleto'}
               </button>
           </div>
       </div>
    </div>
  );
};

export default PayBillScreen;