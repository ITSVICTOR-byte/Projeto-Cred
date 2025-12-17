import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HelpScreen = ({ onNavigate }) => {
  const faq = [
    { q: "Como aumentar meu limite?", a: "O limite é calculado automaticamente baseado no seu uso e pagamento em dia." },
    { q: "O Pix funciona 24h?", a: "Sim! O Pix funciona 24 horas por dia, 7 dias por semana, inclusive feriados." },
    { q: "Como desbloquear meu cartão?", a: "Por enquanto seus cartões são virtuais e já nascem desbloqueados para uso." },
    { q: "Esqueci minha senha, e agora?", a: "Na tela de login, clique em 'Esqueci minha senha' para receber um link de redefinição." }
  ];
  const [openIndex, setOpenIndex] = useState(null);
  const toggleFaq = (index) => setOpenIndex(openIndex === index ? null : index);
  const openSupport = () => window.open("https://wa.me/5511999999999?text=Olá, preciso de ajuda com o CredFácil", "_blank");

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-slide-up pb-safe">
        <div className="bg-slate-900 p-6 pt-10 pb-8 rounded-b-3xl shadow-lg relative z-10">
            <div className="flex justify-between items-center mb-4">
                <button onClick={() => onNavigate('profile')} className="text-white"><ChevronLeft /></button>
                <h2 className="text-xl font-bold text-white">Central de Ajuda</h2>
                <div className="w-6"></div>
            </div>
        </div>
        <div className="p-6 space-y-6 flex-1 overflow-y-auto mt-2">
            <div className="bg-emerald-600 p-6 rounded-3xl shadow-lg text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h3 className="font-bold text-lg mb-2">Precisa falar com a gente?</h3>
                    <p className="text-emerald-100 text-xs mb-4 max-w-[200px]">Nosso time de especialistas está pronto para te atender no WhatsApp.</p>
                    <button onClick={openSupport} className="bg-white text-emerald-600 px-4 py-2 rounded-lg font-bold text-sm shadow active:scale-95 transition-transform">Chamar no WhatsApp</button>
                </div>
                <div className="absolute -right-4 -bottom-8 w-32 h-32 bg-white/10 rounded-full"></div>
                <div className="absolute right-10 -top-8 w-20 h-20 bg-white/10 rounded-full"></div>
            </div>
            <div>
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Dúvidas Comuns</h3>
                <div className="space-y-2">
                    {faq.map((item, i) => (
                        <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                            <div onClick={() => toggleFaq(i)} className="p-4 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition-colors">
                                <span className="font-bold text-sm text-slate-800">{item.q}</span>
                                <ChevronRight size={16} className={`text-gray-400 transition-transform ${openIndex === i ? 'rotate-90' : ''}`} />
                            </div>
                            {openIndex === i && <div className="px-4 pb-4 pt-0 text-xs text-gray-500 leading-relaxed border-t border-gray-50 mt-2"><br/>{item.a}</div>}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </div>
  );
};

export default HelpScreen;