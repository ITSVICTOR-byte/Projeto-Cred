import React, { useState } from 'react';

// 1. Imports do Firebase (Auth)
import { registerUser } from './Firebase';

// 2. Ícones para o Menu Inferior
import { Home, Wallet, PieChart, User, Plus } from 'lucide-react';

// 3. Importando as Telas da Pasta 'screens' (A Faxina!)
import LoginScreen from './screens/LoginScreen';
import CustomModal from './components/CustomModal';
import RegisterStep1 from './screens/RegisterStep1';
import RegisterStep2 from './screens/RegisterStep2';
import RegisterStep3 from './screens/RegisterStep3';
import PendingAccountScreen from './screens/PendingAccountScreen';
import DashboardScreen from './screens/DashboardScreen';
import WalletScreen from './screens/WalletScreen';
import PixScreen from './screens/PixScreen';
import AlertsScreen from './screens/AlertsScreen';
import ProfileScreen from './screens/ProfileScreen';
import ScoreScreen from './screens/ScoreScreen';
import SettingsScreen from './screens/SettingsScreen';
import NewLoanScreen from './screens/NewLoanScreen';
import PendingLoanScreen from './screens/PendingLoanScreen';
import PixKeyManagerScreen from './screens/PixKeyManagerScreen';
import AddressScreen from './screens/AddressScreen';
import MyDataScreen from './screens/MyDataScreen';
import ChangePasswordScreen from './screens/ChangePasswordScreen';
import HelpScreen from './screens/HelpScreen';
import PixReceiptScreen from './screens/PixReceiptScreen';
import StatementScreen from './screens/StatementScreen';
import PayBillScreen from './screens/PayBillScreen';
import LoansHistoryScreen from './screens/LoansHistoryScreen';

// Estilos globais
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
  body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #0f172a; }
  .premium-shadow { box-shadow: 0 10px 40px -10px rgba(0,0,0,0.2); }
  .glass-panel { background: rgba(255, 255, 255, 0.05); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.1); }
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  @keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  .animate-slide-up { animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .animate-fade-in { animation: fadeIn 0.3s ease-out; }
  /* Toggle Switch */
  .toggle-checkbox:checked { right: 0; border-color: #Eab308; }
  .toggle-checkbox:checked + .toggle-label { background-color: #Eab308; }
  input[type=range] { -webkit-appearance: none; width: 100%; background: transparent; }
  input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; height: 24px; width: 24px; border-radius: 50%; background: #Eab308; cursor: pointer; margin-top: -10px; box-shadow: 0 2px 6px rgba(0,0,0,0.3); }
  input[type=range]::-webkit-slider-runnable-track { width: 100%; height: 4px; cursor: pointer; background: #334155; border-radius: 2px; }
`;

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [receiptData, setReceiptData] = useState(null); 
  
  // Estado para Cadastro (Memória entre telas)
  const [registerData, setRegisterData] = useState({ 
    name: '', email: '', password: '', cep: '', street: '', number: '', neighborhood: '' 
  });


  const [modalConfig, setModalConfig] = useState({ 
    isOpen: false, 
    title: '', 
    message: '', 
    type: 'info', // success, error, warning
    onConfirm: null 
  });

  // Função mágica para abrir o modal
  const showModal = (title, message, type = 'info', onConfirm = null) => {
      setModalConfig({ isOpen: true, title, message, type, onConfirm });
  };

  const closeModal = () => {
      setModalConfig(prev => ({ ...prev, isOpen: false }));
  };




  const navigate = (screen, data = null) => {
      if (data) setReceiptData(data); // Salva dados (ex: recibo Pix) se houver
      setCurrentScreen(screen);
  };

  const handleFinalizeRegister = async () => {
    // Validação simples
    if (!registerData.password || registerData.password.length < 6) {
        showModal("Senha Fraca", "A senha precisa ter pelo menos 6 dígitos.", "warning");
        return;
    }

    // Abre o modal de "Carregando" (opcional, ou apenas inicia o processo)
    // Aqui vamos direto para o processo
    
    // Monta o endereço
    const addressPayload = {
        cep: registerData.cep || '',
        street: registerData.street || '',
        number: registerData.number || '',
        neighborhood: registerData.neighborhood || '',
        city: '', state: ''
    };

    // Chama o Firebase
    const result = await registerUser(
        registerData.email, 
        registerData.password, 
        registerData.name, 
        addressPayload
    );

    // --- AQUI ESTÁ A MÁGICA DO PASSO 3 ---
    if (result.success) {
        // Sucesso Bonito
        showModal(
            "Conta Criada! 🎉", 
            "Sua conta foi criada com sucesso. Faça login para começar.", 
            "success", 
            () => navigate('login') // Quando clicar em OK, vai pro login
        );
    } else {
        // Erro Bonito (Traduzindo o erro do Firebase)
        let errorMsg = "Não foi possível criar a conta.";
        let errorTitle = "Erro";

        if (result.error.includes("email-already-in-use")) {
            errorTitle = "E-mail já existe";
            errorMsg = "Este e-mail já possui um cadastro aqui. Tente fazer login.";
        }
        
        showModal(errorTitle, errorMsg, "error");
    }
  };

  const renderScreen = () => {
    const props = {
        onNavigate: navigate,
        showModal: showModal // <--- Agora as telas podem usar o modal!
    };
    switch(currentScreen) {
      case 'login': return <LoginScreen {...props} />;
      
      // Cadastro
      case 'register1': return <RegisterStep1 onNavigate={navigate} data={registerData} setData={setRegisterData} />;
      case 'register2': return <RegisterStep2 onNavigate={navigate} data={registerData} setData={setRegisterData} />;
      case 'register3': return <RegisterStep3 onNavigate={navigate} onFinish={handleFinalizeRegister} />;
      case 'pending-account': return <PendingAccountScreen onNavigate={navigate} />;
      
      // Principal
      case 'dashboard': return <DashboardScreen onNavigate={navigate} balanceVisible={balanceVisible} toggleBalance={() => setBalanceVisible(!balanceVisible)} />;
      case 'wallet': return <WalletScreen onNavigate={navigate} />;
      case 'profile': return <ProfileScreen onNavigate={navigate} />;
      case 'score': return <ScoreScreen onNavigate={navigate} />;
      
      // Funcionalidades
      case 'pix': return <PixScreen onNavigate={navigate} />;
      case 'pix-keys': return <PixKeyManagerScreen onNavigate={navigate} />;
      case 'pix-receipt': return <PixReceiptScreen onNavigate={navigate} data={receiptData} />;
      case 'pay-bill': return <PayBillScreen onNavigate={navigate} />;
      case 'statement': return <StatementScreen onNavigate={navigate} />;
      
      // Empréstimos
      case 'new-loan': return <NewLoanScreen onNavigate={navigate} />;
      case 'pending-loan': return <PendingLoanScreen onNavigate={navigate} />;
      case 'loans-history': return <LoansHistoryScreen onNavigate={navigate} />;
      
      // Configurações e Perfil
      case 'settings': return <SettingsScreen onNavigate={navigate} />;
      case 'alerts': return <AlertsScreen onNavigate={navigate} />;
      case 'my-data': return <MyDataScreen onNavigate={navigate} />;
      case 'address': return <AddressScreen onNavigate={navigate} />;
      case 'change-password': return <ChangePasswordScreen onNavigate={navigate} />;
      case 'help': return <HelpScreen onNavigate={navigate} />;
      
      default: return <LoginScreen {...props} />;
    }
  };

  return (
    <>
      <style>{globalStyles}</style>
      <div className="w-full h-screen bg-gray-200 flex items-center justify-center sm:p-4">
         <div className="w-full h-full sm:w-[400px] sm:h-[850px] bg-white sm:rounded-[3rem] sm:border-[12px] sm:border-slate-800 shadow-2xl relative overflow-hidden flex flex-col">
            <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-28 h-7 bg-black rounded-b-2xl z-50 pointer-events-none"></div>
            
            <div className="flex-1 relative overflow-hidden bg-[#f3f4f6]">
                {renderScreen()}
            </div>
            
            {/* Menu Inferior (Só aparece nas telas principais) */}
            {['dashboard', 'wallet', 'profile', 'score'].includes(currentScreen) && (
              <div className="absolute bottom-6 left-6 right-6 h-16 bg-white rounded-2xl shadow-xl flex justify-around items-center z-40 border border-gray-100">
                 <button onClick={() => navigate('dashboard')} className={`flex flex-col items-center gap-1 w-12 transition-all active:scale-90 ${currentScreen === 'dashboard' ? 'text-slate-900' : 'text-gray-300'}`}><Home size={20} /></button>
                 <button onClick={() => navigate('wallet')} className={`flex flex-col items-center gap-1 w-12 transition-all active:scale-90 ${currentScreen === 'wallet' ? 'text-slate-900' : 'text-gray-300'}`}><Wallet size={20} /></button>
                 <button onClick={() => navigate('new-loan')} className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-white shadow-lg -mt-8 border-4 border-gray-100 active:scale-90 transition-transform"><Plus size={24} /></button>
                 <button onClick={() => navigate('score')} className={`flex flex-col items-center gap-1 w-12 transition-all active:scale-90 ${currentScreen === 'score' ? 'text-slate-900' : 'text-gray-300'}`}><PieChart size={20} /></button>
                 <button onClick={() => navigate('profile')} className={`flex flex-col items-center gap-1 w-12 transition-all active:scale-90 ${currentScreen === 'profile' ? 'text-slate-900' : 'text-gray-300'}`}><User size={20} /></button>
              </div>
            )}
         </div>
      </div>
    </>
  );
};

export default App;