import React, { useState, useEffect } from 'react';
import { getAuth, updateProfile } from "firebase/auth";
import { ChevronLeft, User, Smartphone, FileText, Mail, Lock } from 'lucide-react';
import { getUserProfile, updateUserProfile } from '../Firebase';

const MyDataScreen = ({ onNavigate }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', cpf: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const auth = getAuth();

  useEffect(() => {
    if (auth.currentUser) {
        getUserProfile(auth.currentUser.uid).then(result => {
            if (result.success && result.data) {
                setFormData({
                    name: result.data.name || '',
                    email: result.data.email || auth.currentUser.email,
                    phone: result.data.phone || '',
                    cpf: result.data.cpf || '',
                });
            }
            setLoading(false);
        });
    }
  }, []);

  const handleSave = async () => {
    if (!formData.name) return alert("O nome não pode ficar vazio.");
    setSaving(true);
    const result = await updateUserProfile(auth.currentUser.uid, { name: formData.name, phone: formData.phone });
    if (result.success) {
        alert("Dados atualizados!");
        if(auth.currentUser) await updateProfile(auth.currentUser, { displayName: formData.name });
        onNavigate('profile');
    } else {
        alert("Erro: " + result.error);
    }
    setSaving(false);
  };

  const handlePhoneChange = (value) => {
    value = value.replace(/\D/g, "").substring(0, 11).replace(/^(\d{2})(\d)/g, "($1) $2").replace(/(\d)(\d{4})$/, "$1-$2");
    setFormData({ ...formData, phone: value });
  };

  const getInitials = (name) => {
      if (!name) return "US";
      const parts = name.split(" ");
      if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-fade-in pb-safe">
        <div className="bg-slate-900 p-6 pt-10 pb-16 rounded-b-[2.5rem] shadow-lg relative z-10 mb-[-50px]">
            <div className="flex justify-between items-center mb-6">
                <button onClick={() => onNavigate('profile')} className="text-white"><ChevronLeft /></button>
                <h2 className="text-xl font-bold text-white">Meus Dados</h2>
                <div className="w-6"></div>
            </div>
            <div className="flex flex-col items-center">
                <div className="w-24 h-24 rounded-full border-4 border-white/20 shadow-xl bg-yellow-500 flex items-center justify-center text-slate-900">
                    <span className="text-3xl font-bold">{getInitials(formData.name)}</span>
                </div>
                <p className="text-white/60 text-xs mt-3 font-medium">Conta Pessoal</p>
            </div>
        </div>
        <div className="p-6 space-y-4 flex-1 overflow-y-auto mt-4">
            {loading ? <p className="text-center text-gray-400 mt-10">Carregando...</p> : (
            <div className="bg-white p-6 rounded-3xl shadow-sm space-y-5">
                <div>
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-1 block">Nome Completo</label>
                    <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <User className="text-gray-400" size={20}/>
                        <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="bg-transparent w-full outline-none text-slate-900 font-bold text-sm" />
                        <span className="text-[10px] text-emerald-500 font-bold bg-emerald-50 px-2 py-1 rounded">Editar</span>
                    </div>
                </div>
                 <div>
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-1 block">Celular</label>
                    <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <Smartphone className="text-gray-400" size={20}/>
                        <input value={formData.phone} onChange={e => handlePhoneChange(e.target.value)} placeholder="(00) 00000-0000" maxLength={15} className="bg-transparent w-full outline-none text-slate-900 font-bold text-sm" />
                        <span className="text-[10px] text-emerald-500 font-bold bg-emerald-50 px-2 py-1 rounded">Editar</span>
                    </div>
                </div>
                <div className="opacity-60">
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-1 block flex justify-between"><span>CPF</span><span className="text-[10px] flex items-center gap-1"><Lock size={10}/> Fixo</span></label>
                    <div className="flex items-center gap-3 bg-gray-100 p-3 rounded-xl border border-gray-100 cursor-not-allowed"><FileText className="text-gray-400" size={20}/><input value={formData.cpf || 'Não informado'} readOnly className="bg-transparent w-full outline-none text-slate-600 font-bold text-sm pointer-events-none" /></div>
                </div>
                <div className="opacity-60">
                     <label className="text-xs font-bold text-gray-400 uppercase ml-1 mb-1 block flex justify-between"><span>E-mail</span><span className="text-[10px] flex items-center gap-1"><Lock size={10}/> Fixo</span></label>
                    <div className="flex items-center gap-3 bg-gray-100 p-3 rounded-xl border border-gray-100 cursor-not-allowed"><Mail className="text-gray-400" size={20}/><input value={formData.email} readOnly className="bg-transparent w-full outline-none text-slate-600 font-bold text-sm pointer-events-none" /></div>
                </div>
                <button onClick={handleSave} disabled={saving} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold shadow-lg active:scale-95 transition-transform mt-4">{saving ? 'Salvando...' : 'Salvar Alterações'}</button>
            </div>
            )}
        </div>
    </div>
  );
};

export default MyDataScreen;