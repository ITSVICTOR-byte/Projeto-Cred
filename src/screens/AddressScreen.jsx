import React, { useState, useEffect } from 'react';
import { getAuth } from "firebase/auth";
import { ChevronLeft, MapPin } from 'lucide-react';
import { getUserProfile, updateUserProfile } from '../Firebase';

const AddressScreen = ({ onNavigate }) => {
  const [formData, setFormData] = useState({ cep: '', street: '', number: '', neighborhood: '', city: '', state: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const auth = getAuth();

  useEffect(() => {
    if (auth.currentUser) {
        getUserProfile(auth.currentUser.uid).then(result => {
            if (result.success && result.data.address) {
                setFormData(prev => ({ ...prev, ...result.data.address }));
            }
            setLoading(false);
        });
    }
  }, []);

  const handleCepChange = async (e) => {
    let cep = e.target.value.replace(/\D/g, "");
    setFormData(prev => ({ ...prev, cep: cep }));
    if (cep.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        if (!data.erro) {
          setFormData(prev => ({ ...prev, street: data.logradouro, neighborhood: data.bairro, city: data.localidade, state: data.uf }));
        }
      } catch (error) { console.log("Erro ao buscar CEP"); }
    }
  };

  const handleSave = async () => {
    if (!formData.cep || !formData.street || !formData.number) return alert("Preencha os campos obrigatórios.");
    setSaving(true);
    const result = await updateUserProfile(auth.currentUser.uid, { address: formData });
    if (result.success) { alert("Endereço atualizado!"); onNavigate('profile'); } 
    else alert("Erro: " + result.error);
    setSaving(false);
  };

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-fade-in pb-safe">
        <div className="bg-slate-900 p-6 pt-10 pb-8 rounded-b-3xl shadow-lg relative z-10">
            <div className="flex justify-between items-center mb-4">
                <button onClick={() => onNavigate('profile')} className="text-white"><ChevronLeft /></button>
                <h2 className="text-xl font-bold text-white">Meu Endereço</h2>
                <div className="w-6"></div>
            </div>
        </div>
        <div className="p-6 space-y-4 flex-1 overflow-y-auto">
            {loading ? <p className="text-center text-gray-400">Carregando...</p> : (
            <div className="bg-white p-6 rounded-3xl shadow-sm space-y-4">
                <div>
                    <label className="text-xs font-bold text-gray-400 uppercase ml-1">CEP</label>
                    <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <MapPin className="text-yellow-500" size={20}/>
                        <input value={formData.cep} onChange={handleCepChange} maxLength={8} placeholder="00000000" className="bg-transparent w-full outline-none text-slate-900 font-bold" />
                    </div>
                </div>
                <div className="grid grid-cols-[2fr_1fr] gap-3">
                    <div><label className="text-xs font-bold text-gray-400 uppercase ml-1">Rua</label><input value={formData.street} onChange={e => setFormData({...formData, street: e.target.value})} className="w-full bg-gray-50 p-3 rounded-xl border border-gray-100 outline-none text-slate-900 font-bold text-sm" /></div>
                    <div><label className="text-xs font-bold text-gray-400 uppercase ml-1">Número</label><input value={formData.number} onChange={e => setFormData({...formData, number: e.target.value})} placeholder="123" className="w-full bg-gray-50 p-3 rounded-xl border border-gray-100 outline-none text-slate-900 font-bold text-sm" /></div>
                </div>
                <div><label className="text-xs font-bold text-gray-400 uppercase ml-1">Bairro</label><input value={formData.neighborhood} onChange={e => setFormData({...formData, neighborhood: e.target.value})} className="w-full bg-gray-50 p-3 rounded-xl border border-gray-100 outline-none text-slate-900 font-bold text-sm" /></div>
                <div className="grid grid-cols-[2fr_1fr] gap-3">
                    <div><label className="text-xs font-bold text-gray-400 uppercase ml-1">Cidade</label><input value={formData.city} readOnly className="w-full bg-gray-100 p-3 rounded-xl border border-gray-100 outline-none text-slate-600 font-bold text-sm" /></div>
                    <div><label className="text-xs font-bold text-gray-400 uppercase ml-1">UF</label><input value={formData.state} readOnly className="w-full bg-gray-100 p-3 rounded-xl border border-gray-100 outline-none text-slate-600 font-bold text-sm text-center" /></div>
                </div>
                <button onClick={handleSave} disabled={saving} className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold shadow-lg active:scale-95 transition-transform mt-4">{saving ? 'Salvando...' : 'Atualizar Endereço'}</button>
            </div>
            )}
        </div>
    </div>
  );
};

export default AddressScreen;