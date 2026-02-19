import React, { useEffect, useState } from 'react';
import api from '../api';
import { History, User, Clock, ShieldCheck } from 'lucide-react';

export default function Historico() {
  const [logs, setLogs] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const carregar = async () => {
      try {
        const res = await api.get('/historico/', { headers: { Authorization: `Bearer ${token}` } });
        setLogs(res.data);
      } catch (e) { console.error(e); }
    };
    if (token) carregar();
  }, [token]);

  return (
    <div className="animate-in fade-in duration-500">
      <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase italic mb-2">Trilha de Atividades</h1>
      <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest mb-12 italic">Registro de auditoria por usuário</p>
      
      <div className="space-y-4">
        {logs.map(log => (
          <div key={log.id} className="bg-white p-7 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center justify-between hover:shadow-xl transition-all">
            <div className="flex items-center gap-6">
              <div className={`p-4 rounded-3xl text-white shadow-lg ${log.acao.includes('EXCLUSÃO') ? 'bg-red-500' : log.acao.includes('CADASTRO') ? 'bg-blue-600' : 'bg-slate-800'}`}><History size={24}/></div>
              <div>
                <span className="text-[10px] font-black bg-blue-50 text-blue-600 px-3 py-1 rounded-full uppercase mb-2 block w-fit tracking-widest border border-slate-200">{log.acao}</span>
                <h3 className="font-black text-slate-800 text-xl tracking-tight leading-none uppercase">{log.detalhe}</h3>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-black text-slate-700 flex items-center justify-end gap-2 uppercase italic"><ShieldCheck size={14} className="text-blue-600"/> {log.usuario_email}</p>
              <p className="text-[11px] font-bold text-slate-300 uppercase mt-1 tracking-tighter"><Clock size={12}/> {new Date(log.data).toLocaleString()}</p>
            </div>
          </div>
        ))}
        {logs.length === 0 && <p className="p-20 text-center text-slate-300 font-black uppercase italic tracking-widest">Nenhuma atividade registrada.</p>}
      </div>
    </div>
  );
}