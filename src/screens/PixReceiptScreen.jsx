import React from 'react';
import { ChevronLeft, X, CheckCircle, FileText } from 'lucide-react';
import { Share } from '@capacitor/share';


const PixReceiptScreen = ({ onNavigate, data }) => {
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


  if (!data) return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-fade-in pb-safe">
        <div className="bg-slate-900 p-6 pt-10 pb-8 rounded-b-3xl shadow-lg relative z-10">
            <div className="flex justify-between items-center mb-4">
                <button onClick={() => onNavigate('dashboard')} className="text-white"><ChevronLeft /></button>
                <h2 className="text-xl font-bold text-white">Comprovante</h2>
                <div className="w-6"></div>
            </div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-6 opacity-50">
            <FileText size={48} className="text-slate-400 mb-4"/>
            <p className="text-slate-500 text-center font-medium">Nenhum comprovante encontrado.</p>
            <button onClick={() => onNavigate('dashboard')} className="mt-6 text-blue-600 font-bold text-sm">Voltar ao Início</button>
        </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-slide-up pb-safe relative">
       <div className="pt-8 pb-28 px-6 bg-emerald-600 rounded-b-[3rem] shadow-lg mb-[-60px] relative z-10 print:hidden shrink-0">
          <div className="flex justify-between items-center mb-4">
             <button onClick={() => onNavigate('dashboard')} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors"><X size={20}/></button>
             <h2 className="text-lg font-bold text-white">Comprovante</h2>
             <div className="w-10"></div>
          </div>
          <div className="text-center text-white">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-3 text-emerald-600 shadow-lg animate-bounce">
                  <CheckCircle size={32} />
              </div>
              <h3 className="text-xl font-bold">Transferência realizada!</h3>
              <p className="text-emerald-100 text-sm">{data.date} às {data.time}</p>
          </div>
       </div>

       <div className="flex-1 px-6 overflow-y-auto pt-4 pb-6">
           <div className="bg-white p-6 rounded-3xl premium-shadow space-y-6 print:shadow-none print:border print:border-gray-200 mt-4">
               <div className="text-center border-b border-gray-100 pb-6">
                   <p className="text-gray-400 text-xs font-bold uppercase mb-1">Valor</p>
                   <h1 className="text-4xl font-black text-slate-900">
                       {data.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                   </h1>
               </div>
               <div className="space-y-4">
                   <div><p className="text-gray-400 text-[10px] font-bold uppercase">Quem recebeu</p><p className="text-slate-900 font-bold text-sm">{data.receiverName}</p><p className="text-gray-500 text-xs truncate">Chave: {data.key}</p></div>
                   <div><p className="text-gray-400 text-[10px] font-bold uppercase">Quem enviou</p><p className="text-slate-900 font-bold text-sm">{data.senderName}</p><p className="text-gray-500 text-xs">CredFácil Pagamentos S.A.</p></div>
                   <div className="bg-gray-50 p-3 rounded-xl break-all"><p className="text-gray-400 text-[10px] font-bold uppercase mb-1">ID da Transação</p><p className="text-[10px] text-gray-500 font-mono leading-tight">{data.id}</p></div>
               </div>
           </div>
           <div className="mt-6 space-y-3 print:hidden">
               <button onClick={handleShare} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"><FileText size={18}/> Compartilhar Comprovante</button>
               <button onClick={() => onNavigate('dashboard')} className="w-full py-3 text-slate-500 text-sm font-bold hover:text-slate-700 transition-colors">Fechar e Voltar</button>
           </div>
       </div>
       <style>{` @media print { body * { visibility: hidden; } .animate-slide-up, .animate-slide-up * { visibility: visible; } .animate-slide-up { position: absolute; left: 0; top: 0; width: 100%; height: 100%; background: white; z-index: 9999; } .print\\:hidden { display: none !important; } .print\\:shadow-none { box-shadow: none !important; } } `}</style>
    </div>
  );
};

export default PixReceiptScreen;