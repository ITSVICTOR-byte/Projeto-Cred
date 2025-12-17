import React from 'react';
import { ChevronRight } from 'lucide-react';

const ProfileItem = ({ icon: Icon, label, onClick, color = "text-slate-700", iconColor = "text-slate-500", bgIcon = "bg-slate-100", danger = false }) => (
  <div onClick={onClick} className={`flex items-center justify-between py-4 px-2 cursor-pointer hover:bg-gray-50 transition-colors rounded-xl ${danger ? 'hover:bg-red-50' : ''}`}>
    <div className="flex items-center gap-4">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${bgIcon} ${iconColor}`}>
        {Icon && <Icon size={18} />}
      </div>
      <span className={`font-bold text-sm ${color}`}>{label}</span>
    </div>
    <ChevronRight size={16} className="text-gray-300" />
  </div>
);

export default ProfileItem;