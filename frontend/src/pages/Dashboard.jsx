import React, { useEffect, useState } from 'react';
import api from '../api';
import { FileText, DollarSign } from 'lucide-react';

export default function Dashboard() {
  const [patrimonio, setPatrimonio] = useState({ valor_investido: 0 });
  const [alertas, setAlertas] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resPat, resAlerta] = await Promise.all([
          api.get('/produtos/patrimonio'),
          api.get('/produtos/alertas')
        ]);
        setPatrimonio(resPat.data);
        setAlertas(resAlerta.data);
      } catch (err) { console.error("Erro ao carregar dashboard", err); }
    };
    fetchData();
  }, []);

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-12">
        <h1 className="text-4xl font-black text-slate-800 tracking-tighter italic">Painel Geral</h1>
        {/* Para o PDF, abrimos em nova aba. No Backend, a rota PDF deve ser pública ou usar token via URL */}
        <button onClick={() => window.open('http://localhost:8000/produtos/relatorio/pdf', '_blank')} 
          className="bg-slate-900 text-white px-8 py-4 rounded-3xl font-black flex items-center gap-3 hover:bg-black transition-all text-xs">
          <FileText size={22}/> Baixar Lista de Compras (PDF)
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100">
            <div className="bg-green-50 text-green-600 w-12 h-12 rounded-2xl flex items-center justify-center mb-4"><DollarSign/></div>
            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Patrimônio em Custo</p>
            <h2 className="text-4xl font-black text-slate-800 tracking-tighter">R$ {Number(patrimonio.valor_investido).toLocaleString('pt-BR')}</h2>
        </div>
        
        <div className="bg-white rounded-[3rem] p-10 border border-slate-100">
          <h3 className="text-xl font-black text-slate-800 mb-6 flex items-center gap-3 uppercase">Reposição Urgente</h3>
          <div className="space-y-3">
            {alertas.map(item => (
              <div key={item.id} className="flex justify-between items-center p-4 bg-red-50 rounded-2xl border border-red-100">
                <span className="font-black text-slate-700">{item.nome}</span>
                <span className="text-red-600 font-black">Estoque: {item.estoque_atual}</span>
              </div>
            ))}
            {alertas.length === 0 && <p className="text-slate-400 italic">Tudo em dia!</p>}
          </div>
        </div>
      </div>
    </div>
  );
}