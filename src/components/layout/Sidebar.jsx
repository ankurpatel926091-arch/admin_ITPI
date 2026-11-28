import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  UserCheck,
  MessageSquare,
  LogOut,
  ExternalLink
} from 'lucide-react';
import { useAdminAuth } from '../../context/AdminAuthContext';
import { useRegistrations } from '../../context/RegistrationsContext';
import logoImg from '../../assets/images/logo.png';

export default function Sidebar({ isOpen, onClose }) {
  const { currentUser, logout } = useAdminAuth();
  const { stats } = useRegistrations();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    {
      to: '/chapter-nominations',
      label: 'Chapter Nominations',
      icon: ShieldCheck,
      badge: (stats.pendingChapters || 0) > 0 ? `${stats.pendingChapters} pending` : null,
      badgeColor: 'bg-red-500 text-white font-bold'
    },
    {
      to: '/individual-delegates',
      label: 'Individual Delegates',
      icon: UserCheck,
      badge: (stats.pendingIndividuals || 0) > 0 ? `${stats.pendingIndividuals} pending` : null,
      badgeColor: 'bg-red-500 text-white font-bold'
    },
    {
      to: '/enquiries',
      label: 'Contact Enquiries',
      icon: MessageSquare,
      badge: (stats.pendingEnquiries || 0) > 0 ? `${stats.pendingEnquiries} new` : null,
      badgeColor: 'bg-amber-400 text-slate-900 font-bold'
    }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          onClick={onClose} 
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Container in Signature Royal Navy Theme */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col w-72 bg-gradient-to-b from-[#061530] via-[#091f48] to-[#040e24] text-white border-r border-blue-900/30 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo Brand Header */}
        <div className="flex items-center gap-3.5 px-6 py-5 border-b border-white/10 bg-black/20">
          <div className="w-12 h-12 rounded-2xl bg-white p-2 shadow-lg flex items-center justify-center shrink-0 border border-blue-200/20">
            <img src={logoImg} alt="ITPI Emblem" className="w-full h-full object-contain" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">Admin Secretariat</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            </div>
            <h1 className="font-serif text-lg font-black text-white leading-tight">ITPI Sports 2027</h1>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-3.5 py-5 space-y-1.5 overflow-y-auto">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-200/40">
            Tournament Management
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => onClose && onClose()}
                className={({ isActive }) =>
                  `flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 group ${
                    isActive
                      ? 'bg-gradient-to-r from-[#0f3d8c] to-[#1d4ed8] text-white font-bold shadow-lg shadow-blue-900/40 border-l-4 border-amber-400'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-amber-300' : 'text-blue-300/80'}`} />
                      <span className="whitespace-nowrap">{item.label}</span>
                    </div>
                    {item.badge && (
                      <span className={`shrink-0 whitespace-nowrap leading-none text-[10px] px-2 py-1 rounded-full font-bold ${
                        isActive 
                          ? 'bg-white/20 text-white' 
                          : item.badgeColor || 'bg-blue-950/80 text-blue-200 border border-blue-800'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}

          
        </nav>

        {/* Current User & Logout Section */}
        <div className="p-4 border-t border-white/10 bg-black/25">
          <div className="flex items-center gap-3 p-2 rounded-xl bg-white/10 border border-white/10 mb-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-400 to-red-500 flex items-center justify-center font-black text-[#061530] text-xs shadow-md">
              {currentUser?.avatar || 'AD'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{currentUser?.name}</p>
              <p className="text-[10px] text-blue-200/70 truncate">{currentUser?.role}</p>
            </div>
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-rose-300 hover:text-white hover:bg-rose-900/40 rounded-xl transition-colors border border-rose-500/20 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out Session</span>
          </button>
        </div>
      </aside>
    </>
  );
}
