import React, { useState, useEffect } from 'react';
import { getAuth } from "firebase/auth";
import { ChevronLeft, Bell } from 'lucide-react';
import { getUserNotifications } from '../Firebase';

const AlertsScreen = ({ onNavigate }) => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const auth = getAuth();

    useEffect(() => {
        if (auth.currentUser) {
            getUserNotifications(auth.currentUser.uid).then(result => {
                if (result.success) setNotifications(result.data);
                setLoading(false);
            });
        }
    }, []);

    return (
        <div className="flex flex-col h-full bg-[#f3f4f6] animate-fade-in">
            <div className="bg-white p-6 border-b pt-10 flex gap-4 items-center shadow-sm z-10 relative">
                <button onClick={() => onNavigate('dashboard')}><ChevronLeft /></button>
                <h2 className="text-xl font-bold text-slate-800">Notificações</h2>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {loading ? (
                    <p className="text-center text-gray-400 mt-10">Carregando avisos...</p>
                ) : notifications.length > 0 ? (
                    notifications.map(note => (
                        <div key={note.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex gap-4 items-start animate-slide-up">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 font-bold text-sm shadow-sm ${note.iconData ? 'bg-yellow-500 text-slate-900' : note.type === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'}`}>
                                {note.iconData ? note.iconData.initials : <Bell size={20}/>}
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h4 className="font-bold text-sm text-slate-900">{note.title}</h4>
                                    <span className="text-[10px] text-gray-400 whitespace-nowrap ml-2">{note.timeAgo}</span>
                                </div>
                                <p className="text-xs text-gray-500 mt-1 whitespace-pre-line leading-relaxed">{note.message}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center mt-20 opacity-50"><Bell size={48} className="text-gray-300 mb-4"/><p className="text-gray-400 text-sm">Nenhuma notificação por enquanto.</p></div>
                )}
            </div>
        </div>
    );
};

export default AlertsScreen;