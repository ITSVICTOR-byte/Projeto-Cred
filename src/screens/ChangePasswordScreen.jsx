import React, { useState } from 'react';
import { ChevronLeft, Lock, Key } from 'lucide-react';
import { changeUserPassword } from '../Firebase';

const ChangePasswordScreen = ({ onNavigate }) => {
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = async () => {
    if (!currentPass || !newPass || !confirmPass) return alert("Preencha todos os campos.");
    if (newPass !== confirmPass) return alert("A nova senha e a confirmação não batem.");
    if (newPass.length < 6) return alert("A nova senha precisa ter no mínimo 6 dígitos.");

    setLoading(true);
    const result = await changeUserPassword(currentPass, newPass);

    if (result.success) { alert("Sucesso! Senha alterada."); onNavigate('settings'); } 
    else { alert("Erro: " + result.error); }
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-slide-up pb-safe">
        <div className="bg-slate-900 p-6 pt-10 pb-8 rounded-b-3xl shadow-lg relative z-10">
            <div className="flex justify-between items-center mb-4">
                <button onClick={() => onNavigate('settings')} className="text-white"><ChevronLeft /></button>
                <h2 className="text-xl font-bold text-white">Alterar Senha</h2>
                <div className="w-6"></div>
            </div>
        </div>
        <div className="p-6 space-y-6 flex-1 overflow-y-auto mt-4">
            <div className="bg-white p-6 rounded-3xl shadow-sm space-y-5">
                <div>
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-1 block">Senha Atual</label>
                    <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100"><Lock className="text-gray-400" size={20}/><input type="password" value={currentPass} onChange={e => setCurrentPass(e.target.value)} placeholder="Digite sua senha atual" className="bg-transparent w-full outline-none text-slate-900 font-bold text-sm" /></div>
                </div>
                <div className="h-px bg-gray-100 my-2"></div>
                <div>
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-1 block">Nova Senha</label>
                    <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100"><Key className="text-gray-400" size={20}/><input type="password" value={newPass} onChange={e => setNewPass(e.target.value)} placeholder="Mínimo 6 dígitos" className="bg-transparent w-full outline-none text-slate-900 font-bold text-sm" /></div>
                </div>
                <div>
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-1 block">Confirmar Nova Senha</label>
                    <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100"><Key className="text-gray-400" size={20}/><input type="password" value={confirmPass} onChange={e => setConfirmPass(e.target.value)} placeholder="Repita a nova senha" className="bg-transparent w-full outline-none text-slate-900 font-bold text-sm" /></div>
                </div>
                <button onClick={handleChange} disabled={loading} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold shadow-lg active:scale-95 transition-transform mt-4">{loading ? 'Validando...' : 'Confirmar Alteração'}</button>
            </div>
        </div>
    </div>
  );
};

export default ChangePasswordScreen;