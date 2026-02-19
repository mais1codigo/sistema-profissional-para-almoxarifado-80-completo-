import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Package, ArrowLeftRight, Users, LogOut } from 'lucide-react';

export default function Layout({ children }) {
  const location = useLocation();
  
  const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/';
  };

  const menuItems = [
    { path: '/', icon: <LayoutDashboard size={20}/>, label: 'Dashboard' },
    { path: '/produtos', icon: <Package size={20}/>, label: 'Estoque' },
    { path: '/movimentacoes', icon: <ArrowLeftRight size={20}/>, label: 'Movimentações' },
    { path: '/usuarios', icon: <Users size={20}/>, label: 'Equipe' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <div className="w-72 bg-slate-900 text-white p-8 flex flex-col fixed h-full shadow-2xl z-10">
        <div className="flex items-center gap-3 mb-12">
          <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-900/50"><Package size={24}/></div>
          <h1 className="text-2xl font-black tracking-tighter uppercase italic">Almox <span className="text-blue-500">Pro</span></h1>
        </div>
        
        <nav className="flex-1 space-y-3">
          {menuItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`flex items-center gap-4 p-4 rounded-2xl transition-all font-bold ${
                location.pathname === item.path ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/20' : 'hover:bg-slate-800 text-slate-400'
              }`}
            >
              {item.icon} {item.label}
            </Link>
          ))}
        </nav>

        <button onClick={logout} className="flex items-center gap-4 p-4 text-red-400 hover:bg-red-900/20 rounded-2xl transition-all font-bold mt-auto border border-red-900/30">
          <LogOut size={20} /> Sair do Sistema
        </button>
      </div>

      <div className="flex-1 ml-72 p-12 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}