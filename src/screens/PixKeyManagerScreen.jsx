import React, { useState, useEffect } from 'react';
import { getAuth } from "firebase/auth";
import { ChevronLeft, Plus, Key, Smartphone, Mail, User, Shield, X } from 'lucide-react';
import { getMyPixKeys, addPixKey, generateRandomPixKey, deletePixKey } from '../Firebase';

const PixKeyManagerScreen = ({ onNavigate }) => {
    const [keys, setKeys] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [type, setType] = useState('phone');
    const [loading, setLoading] = useState(false);
    const auth = getAuth();

    const loadKeys = async () => {
        const result = await getMyPixKeys(auth.currentUser.uid);
        if (result.success) setKeys(result.data);
    };

    useEffect(() => { loadKeys(); }, []);

    const handleInputChange = (e) => {
        let value = e.target.value;
        if (type === 'phone') {
            value = value.replace(/\D/g, "").substring(0, 11).replace(/^(\d{2})(\d)/g, "($1) $2").replace(/(\d)(\d{4})$/, "$1-$2");
        } else if (type === 'cpf') {
            value = value.replace(/\D/g, "").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d)/, "$1.$2").replace(/(\d{3})(\d{1,2})$/, "$1-$2").substring(0, 14);
        }
        setInputValue(value);
    };

    const handleSaveKey = async () => {
        if (type === 'random') {
            setLoading(true);
            const result = await generateRandomPixKey(auth.currentUser.uid);
            if (result.success) { alert("Nova chave aleatória gerada!"); loadKeys(); } 
            else alert("Erro: " + result.error);
            setLoading(false);
        } else {
            if (!inputValue) return alert("Digite a chave.");
            setLoading(true);
            const result = await addPixKey(auth.currentUser.uid, inputValue, type);
            if (result.success) { alert("Chave cadastrada!"); setInputValue(''); loadKeys(); } 
            else alert("Erro: " + result.error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if(!window.confirm("Apagar esta chave?")) return;
        await deletePixKey(id);
        loadKeys();
    };

    return (
        <div className="flex flex-col h-full bg-[#f3f4f6] animate-fade-in">
            <div className="bg-slate-900 p-6 pt-10 pb-8 rounded-b-3xl shadow-lg">
                <div className="flex justify-between items-center mb-4">
                    <button onClick={() => onNavigate('profile')} className="text-white"><ChevronLeft /></button>
                    <h2 className="text-xl font-bold text-white">Minhas Chaves Pix</h2>
                    <div className="w-6"></div>
                </div>
            </div>
            <div className="p-6 space-y-6 flex-1 overflow-y-auto">
                <div className="bg-white p-5 rounded-2xl shadow-sm">
                    <h3 className="font-bold text-slate-800 mb-4 text-sm">Cadastrar Nova Chave</h3>
                    <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar pb-2">
                        {['phone', 'email', 'cpf', 'random'].map(t => (
                            <button key={t} onClick={() => { setType(t); setInputValue(''); }} className={`px-4 py-2 rounded-xl text-xs font-bold capitalize border transition-all whitespace-nowrap ${type === t ? 'bg-slate-900 text-white border-slate-900 shadow-md transform scale-105' : 'bg-gray-50 text-gray-500 border-gray-200'}`}>
                                {t === 'phone' ? 'Celular' : t === 'random' ? 'Chave Aleatória' : t.toUpperCase()}
                            </button>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        {type === 'random' ? (
                            <div className="flex-1 bg-gray-50 border border-gray-200 border-dashed rounded-xl px-4 py-3 flex items-center justify-center text-gray-400 text-xs italic">Toque no + para gerar uma chave única</div>
                        ) : (
                            <input value={inputValue} onChange={handleInputChange} type={type === 'email' ? 'email' : 'text'} placeholder={type === 'phone' ? '(11) 90000-0000' : type === 'cpf' ? '000.000.000-00' : 'seu@email.com'} className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none text-sm font-bold text-slate-800 focus:border-yellow-500 transition-colors"/>
                        )}
                        <button onClick={handleSaveKey} disabled={loading} className="bg-emerald-500 text-white w-14 rounded-xl flex items-center justify-center shadow-lg active:scale-95 hover:bg-emerald-600 transition-colors">
                            {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Plus size={24}/>}
                        </button>
                    </div>
                </div>
                <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Chaves Ativas</h3>
                    <div className="space-y-3">
                        {keys.map(k => (
                            <div key={k.id} className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm border border-gray-100 group">
                                <div className="flex items-center gap-3 overflow-hidden">
                                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                                        {k.type === 'random' ? <Shield size={18}/> : k.type === 'phone' ? <Smartphone size={18}/> : k.type === 'email' ? <Mail size={18}/> : <User size={18}/>}
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="font-bold text-sm text-slate-800 truncate pr-2">{k.key}</p>
                                        <div className="flex gap-2">
                                            <p className="text-[10px] text-gray-400 uppercase font-bold">{k.type === 'phone' ? 'Celular' : k.type === 'random' ? 'Aleatória' : k.type}</p>
                                            <button onClick={() => {navigator.clipboard.writeText(k.key); alert("Copiada!");}} className="text-[10px] text-blue-500 font-bold hover:underline">Copiar</button>
                                        </div>
                                    </div>
                                </div>
                                <button onClick={() => handleDelete(k.id)} className="text-gray-300 hover:text-red-500 p-2 transition-colors"><X size={18}/></button>
                            </div>
                        ))}
                        {keys.length === 0 && <div className="text-center py-10 opacity-50 border-2 border-dashed border-gray-200 rounded-2xl"><Key className="mx-auto mb-2 text-gray-300" size={32}/><p className="text-gray-400 text-xs">Nenhuma chave cadastrada.</p></div>}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PixKeyManagerScreen;