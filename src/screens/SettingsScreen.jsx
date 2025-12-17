import React, { useState, useEffect } from 'react';
import { getAuth, signOut } from "firebase/auth";
import { ChevronLeft, ChevronRight, LogOut } from 'lucide-react';
import { getUserProfile, updateUserProfile } from '../Firebase';
import Card from '../components/Card';
import ToggleSwitch from '../components/ToggleSwitch';

const SettingsScreen = ({ onNavigate }) => {
  const [config, setConfig] = useState({ push: true, emailAlerts: true, sms: false, faceId: false, darkMode: false });
  const [loading, setLoading] = useState(true);
  const auth = getAuth();

  useEffect(() => {
    if (auth.currentUser) {
        getUserProfile(auth.currentUser.uid).then(result => {
            if (result.success && result.data.settings) {
                setConfig(prev => ({ ...prev, ...result.data.settings }));
            }
            setLoading(false);
        });
    }
  }, []);

  const handleToggle = async (key) => {
    const newValue = !config[key];
    const newConfig = { ...config, [key]: newValue };
    setConfig(newConfig);
    await updateUserProfile(auth.currentUser.uid, { settings: newConfig });
  };

  const handleLogout = async () => {
      if(window.confirm("Sair do App?")) {
          await signOut(auth);
          onNavigate('login');
      }
  };

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-slide-up pb-24 overflow-y-auto no-scrollbar">
       <div className={`pt-10 pb-8 px-6 rounded-b-[2.5rem] shadow-lg relative z-10 mb-[-30px] bg-slate-900`}>
          <div className="flex justify-between items-center mb-6">
             <button onClick={() => onNavigate('profile')} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/10 backdrop-blur-sm"><ChevronLeft size={20}/></button>
             <h2 className="text-lg font-bold text-white">Configurações</h2>
             <div className="w-10"></div>
          </div>
       </div>
       <div className="px-6 relative z-20 space-y-6 mt-10">
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Segurança</h3>
            <Card className="py-1 px-5">
               <div onClick={() => onNavigate('change-password')} className="py-4 border-b border-gray-50 flex justify-between items-center cursor-pointer active:opacity-50">
                  <span className="text-sm font-medium text-slate-700">Alterar Senha do App</span>
                  <ChevronRight size={16} className="text-gray-300" />
               </div>
            </Card>
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Geral</h3>
            <Card className="py-1 px-5">
               <ToggleSwitch label="Modo Escuro" checked={config.darkMode} onChange={() => handleToggle('darkMode')} />
               <div onClick={handleLogout} className="py-4 flex justify-between items-center cursor-pointer text-red-500">
                  <span className="text-sm font-bold">Sair do Aplicativo</span>
                  <LogOut size={16} />
               </div>
            </Card>
          </div>
       </div>
    </div>
  );
};

export default SettingsScreen;