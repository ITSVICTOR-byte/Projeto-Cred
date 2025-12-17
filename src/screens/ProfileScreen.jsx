import React, { useState, useEffect } from 'react';
import { getAuth, signOut } from "firebase/auth";
import { ChevronLeft, Settings, User, MapPin, Key, HelpCircle, LogOut } from 'lucide-react';
import { getUserProfile } from '../Firebase';
import Card from '../components/Card';
import ProfileItem from '../components/ProfileItem';

const ProfileScreen = ({ onNavigate }) => {
  const [userData, setUserData] = useState(null);
  const auth = getAuth();

  useEffect(() => {
    if (auth.currentUser) {
        getUserProfile(auth.currentUser.uid).then(result => {
            if (result.success) setUserData(result.data);
        });
    }
  }, []);

  const handleLogout = async () => {
    if (window.confirm("Tem certeza que deseja sair?")) {
        await signOut(auth);
        alert("Você saiu da conta.");
        onNavigate('login');
    }
  };

  const getInitials = (name) => {
      if (!name) return "US";
      const parts = name.split(" ");
      if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <div className="flex flex-col h-full bg-[#f3f4f6] animate-fade-in pb-24 overflow-y-auto no-scrollbar">
       <div className={`pt-10 pb-16 px-6 rounded-b-[2rem] shadow-lg relative z-10 mb-[-60px] bg-slate-900`}>
          <div className="flex justify-between items-center mb-6">
             <button onClick={() => onNavigate('dashboard')} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/10"><ChevronLeft size={20}/></button>
             <h2 className="text-lg font-bold text-white">Meu Perfil</h2>
             <button onClick={() => onNavigate('settings')} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/10"><Settings size={20}/></button>
          </div>
          <div className="flex items-center gap-4">
             <div className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl border-4 border-white/20 shadow-xl text-slate-900 bg-yellow-500`}>
                 {userData ? getInitials(userData.name) : "..."}
             </div>
             <div>
                 <h3 className="text-white font-bold text-xl">{userData ? userData.name : "Carregando..."}</h3>
                 <p className="text-white/60 text-sm">{userData ? userData.email : "..."}</p>
             </div>
          </div>
       </div>
       <div className="px-6 relative z-20 space-y-6 mt-20">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
             <p className="text-xs font-bold text-gray-400 uppercase mb-2">Sua Chave Pix (E-mail)</p>
             <div className="flex justify-between items-center">
                 <span className="font-bold text-slate-800">{auth.currentUser?.email}</span>
                 <button onClick={() => {navigator.clipboard.writeText(auth.currentUser?.email); alert("E-mail copiado!");}} className="text-xs bg-gray-100 px-2 py-1 rounded text-slate-600 font-bold">Copiar</button>
             </div>
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Minha Conta</h3>
            <Card className="py-2 px-4">
                <ProfileItem icon={User} label="Meus Dados" iconColor="text-blue-600" bgIcon="bg-blue-50" onClick={() => onNavigate('my-data')} />
                <div className="h-px bg-gray-50 mx-2"></div>
                <ProfileItem icon={MapPin} label="Endereço" iconColor="text-purple-600" bgIcon="bg-purple-50" onClick={() => onNavigate('address')} />
            </Card>
          </div>
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Serviços</h3>
            <Card className="py-2 px-4">
                <ProfileItem icon={Key} label="Chaves Pix" iconColor="text-emerald-600" bgIcon="bg-emerald-50" onClick={() => onNavigate('pix-keys')} />
                <div className="h-px bg-gray-50 mx-2"></div>    
                <ProfileItem icon={HelpCircle} label="Central de Ajuda" iconColor="text-cyan-600" bgIcon="bg-cyan-50" onClick={() => onNavigate('help')} />
            </Card>
          </div>
          <div>
             <Card className="py-2 px-4 border-red-100">
                <ProfileItem icon={LogOut} label="Sair da Conta" iconColor="text-red-500" bgIcon="bg-red-50" color="text-red-500" danger={true} onClick={handleLogout} />
             </Card>
          </div>
          <div className="text-center pb-4">
             <p className="text-[10px] text-gray-400">ID: {auth.currentUser?.uid}</p>
             <p className="text-[10px] text-gray-400">Versão 2.5.0 (Prod)</p>
          </div>
       </div>
    </div>
  );
};

export default ProfileScreen;