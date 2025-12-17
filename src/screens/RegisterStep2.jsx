import React from 'react';
import { MapPin, Shield, ChevronLeft } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';

const RegisterStep2 = ({ onNavigate, data, setData }) => {
  
  // Função que busca o endereço
  const handleCepChange = async (e) => {
    let cep = e.target.value.replace(/\D/g, ""); // Remove não-números
    
    // Atualiza o estado visual do CEP
    setData({ ...data, cep: cep });

    // Se tiver 8 dígitos, vai na internet buscar
    if (cep.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const result = await response.json();
        
        if (!result.erro) {
          // Preenche os outros campos sozinho!
          setData(prev => ({
            ...prev,
            cep: cep,
            street: result.logradouro,
            neighborhood: result.bairro,
            // (Cidade e Estado não temos inputs visíveis aqui, mas poderíamos salvar se quisesse)
          }));
        }
      } catch (error) {
        console.log("Erro ao buscar CEP");
      }
    }
  };

  return (
    <div className="absolute inset-0 z-50 bg-slate-900 flex flex-col animate-slide-up">
      <div className="px-6 pt-12 pb-6 flex items-center justify-between border-b border-white/5">
         <button onClick={() => onNavigate('register1')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10"><ChevronLeft/></button>
         <div className="flex flex-col items-end">
            <span className="text-yellow-500 text-xs font-bold uppercase tracking-widest">Passo 2 de 3</span>
            <span className="text-white font-bold text-lg">Endereço & Senha</span>
         </div>
      </div>
      <div className="flex-1 overflow-y-auto px-6 py-8">
         <div className="space-y-5">
            {/* INPUT CEP COM A LÓGICA NOVA */}
            <Input 
                dark 
                label="CEP" 
                icon={MapPin} 
                placeholder="00000-000" 
                maxLength={8}
                value={data.cep || ''} 
                onChange={handleCepChange} // <--- AQUI A MÁGICA
            />
            
            <div className="grid grid-cols-[2fr_1fr] gap-4">
              <Input dark label="Endereço" placeholder="Rua..." value={data.street || ''} onChange={(e) => setData({ ...data, street: e.target.value })} />
              <Input dark label="Número" placeholder="123" value={data.number || ''} onChange={(e) => setData({ ...data, number: e.target.value })} />
            </div>
            
            <Input dark label="Bairro" placeholder="Bairro" value={data.neighborhood || ''} onChange={(e) => setData({ ...data, neighborhood: e.target.value })} />
            
            <div className="h-px bg-white/10 my-4"></div>
            
            <Input dark label="Criar Senha" type="password" icon={Shield} placeholder="Mínimo 6 dígitos" value={data.password} onChange={(e) => setData({ ...data, password: e.target.value })} />
            <Input dark label="Confirmar Senha" type="password" icon={Shield} placeholder="Repita a senha" />
         </div>
      </div>
      <div className="p-6 border-t border-white/5 bg-slate-900"><Button onClick={() => onNavigate('register3')} variant="accent">Próximo: Documentos</Button></div>
    </div>
  );
};

export default RegisterStep2;