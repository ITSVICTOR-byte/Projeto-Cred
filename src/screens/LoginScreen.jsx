import React, { useState } from 'react';
import { User, Shield, ChevronRight } from 'lucide-react';
import { loginUser } from '../Firebase';
import Button from '../components/Button';
import Input from '../components/Input';

const LoginScreen = ({ onNavigate }) => {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState('');      
  const [password, setPassword] = useState(''); 

  const handleLogin = async () => {
    if (!user || !password) {
      alert("Por favor, preencha o e-mail e a senha.");
      return;
    }
    setLoading(true);
    try {
      const result = await loginUser(user, password);
      if (result.success) {
          setLoading(false);
          onNavigate('dashboard');
      } else {
          setLoading(false);
          alert("E-mail ou senha incorretos.");
      }
    } catch (error) {
      setLoading(false);
      alert("Erro de conexão.");
    }
  };

  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-between p-8 animate-fade-in bg-slate-900 text-white">
      <div className="mt-12">
        <div className="flex items-center gap-2 mb-6 opacity-80">
          <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center text-slate-900 font-bold">C</div>
          <span className="font-bold text-lg tracking-tight">CredFácil</span>
        </div>
        <h1 className="text-4xl font-bold leading-tight tracking-tight">Olá,<br/><span className="text-yellow-500">bem-vindo</span> de volta.</h1>
      </div>
      <div className="glass-panel rounded-3xl p-6 shadow-2xl">
        <div className="space-y-4">
          <Input dark label="Acesso" placeholder="CPF ou E-mail" icon={User} value={user} onChange={(e) => setUser(e.target.value)} />
          <Input dark label="Senha" type="password" placeholder="••••••" icon={Shield} value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <Button onClick={handleLogin} variant="accent" className="mt-8 font-bold">
           {loading ? 'Entrando...' : 'Acessar Conta'} <ChevronRight size={18}/>
        </Button>
      </div>
      <div className="text-center mb-4">
        <button onClick={() => onNavigate('register1')} className="text-sm text-gray-400 hover:text-white transition-colors">
          Não tem conta? <span className="font-bold text-yellow-500 underline decoration-yellow-500/50">Cadastre-se agora</span>
        </button>
      </div>
    </div>
  );
};

export default LoginScreen;