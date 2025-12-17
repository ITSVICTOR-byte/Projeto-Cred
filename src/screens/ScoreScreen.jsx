import React, { useState, useEffect } from 'react';
import { getAuth } from "firebase/auth";
import { ChevronLeft, PieChart, Lightbulb } from 'lucide-react';
import { calculateUserScore } from '../Firebase';
import Card from '../components/Card';

const ScoreScreen = ({ onNavigate }) => {
  const [scoreData, setScoreData] = useState({ score: 0, limit: 0, rating: "Calculando..." });
  const [loading, setLoading] = useState(true);
  const auth = getAuth();

  useEffect(() => {
    const fetchScore = async () => {
        if (auth.currentUser) {
            const result = await calculateUserScore(auth.currentUser.uid);
            if (result.success) setScoreData(result);
        }
        setLoading(false);
    };
    fetchScore();
  }, []);

  const getScoreColor = () => {
      if (scoreData.score < 400) return "text-red-500";
      if (scoreData.score < 700) return "text-yellow-500";
      return "text-emerald-500";
  };
  
  const getScoreBorder = () => {
      if (scoreData.score < 400) return "border-red-500";
      if (scoreData.score < 700) return "border-yellow-500";
      return "border-emerald-500";
  };

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-fade-in pb-24">
        <div className="pt-10 pb-8 px-6 rounded-b-[2rem] shadow-lg relative z-10 mb-[-30px] bg-slate-900">
            <div className="flex justify-between items-center mb-6">
                <button onClick={() => onNavigate('dashboard')} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"><ChevronLeft size={20}/></button>
                <h2 className="text-lg font-bold text-white">Análise de Crédito</h2>
                <div className="w-10"></div>
            </div>
        </div>
        <div className="px-6 relative z-20 mt-10 space-y-6">
            <Card className="flex flex-col items-center text-center p-6">
                <h3 className="text-gray-400 font-bold text-xs uppercase tracking-widest mb-6">Seu Score Atual</h3>
                <div className="relative w-48 h-24 overflow-hidden mb-2">
                   <div className="absolute top-0 left-0 w-48 h-48 rounded-full border-[20px] border-gray-100 box-border"></div>
                   <div className={`absolute top-0 left-0 w-48 h-48 rounded-full border-[20px] ${getScoreBorder()} box-border border-b-transparent border-l-transparent transform -rotate-45 origin-center`}></div>
                   <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center translate-y-1">
                       <span className={`text-4xl font-black block -mb-1 ${getScoreColor()}`}>{loading ? "..." : scoreData.score}</span>
                       <span className={`text-xs font-bold px-2 py-0.5 rounded-full bg-gray-100 ${getScoreColor()}`}>{scoreData.rating}</span>
                   </div>
                </div>
                <p className="text-xs text-gray-400 max-w-[200px] mt-2">
                    {scoreData.score > 700 ? "Sua pontuação é excelente! Você tem acesso às melhores taxas." : "Movimente sua conta e pague em dia para aumentar seu limite."}
                </p>
            </Card>
            <Card className="p-6">
                <h3 className="font-bold mb-6 flex items-center gap-2 text-slate-900"><PieChart size={18} className="text-slate-900" /> Limites Aprovados</h3>
                <div className="flex items-center gap-6">
                    <div className="relative w-28 h-28 rounded-full flex items-center justify-center flex-shrink-0 border-8 border-slate-900 bg-gray-100">
                         <div className="text-center"><span className="text-[10px] text-gray-400 block">Total</span><span className="font-bold text-sm text-slate-900">{loading ? "..." : (scoreData.limit).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span></div>
                    </div>
                    <div className="flex-1 space-y-4">
                        <div>
                            <div className="flex justify-between text-xs mb-1"><span className="font-bold text-slate-900">Empréstimo Pessoal</span></div>
                            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-slate-900 w-[100%]"></div></div>
                            <p className="text-[10px] text-gray-400 mt-1">Pré-aprovado com base no seu perfil.</p>
                        </div>
                    </div>
                </div>
            </Card>
            <div className="p-4 rounded-2xl flex gap-3 items-start border border-yellow-100 bg-yellow-50">
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 bg-yellow-100 text-yellow-600"><Lightbulb size={18}/></div>
                <div><h4 className="font-bold text-sm mb-1 text-yellow-800">Como aumentar?</h4><p className="text-xs text-yellow-700 leading-relaxed">O nosso sistema analisa seu saldo em conta e pagamento de parcelas. Mantenha dinheiro na conta para subir de nível!</p></div>
            </div>
        </div>
    </div>
  );
};

export default ScoreScreen;