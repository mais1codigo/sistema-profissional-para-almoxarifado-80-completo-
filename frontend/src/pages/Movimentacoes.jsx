import React, { useEffect, useState } from 'react';
import api from '../api';
import { ArrowUpCircle, ArrowDownCircle, Plus, Loader2, Calendar, Package } from 'lucide-react';

export default function Movimentacoes() {
  const [movs, setMovs] = useState([]);
  const [prods, setProds] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('token');

  const [novaMov, setNovaMov] = useState({ produto_id: '', tipo: 'entrada', quantidade: 1, observacao: '' });

  const carregarDados = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const [resMov, resProd] = await Promise.all([
        api.get('/movimentacoes/', config),
        api.get('/produtos/', config)
      ]);
      setMovs(Array.isArray(resMov.data) ? resMov.data : []);
      setProds(Array.isArray(resProd.data) ? resProd.data : []);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { carregarDados(); }, []);

  const handleSalvar = async (e) => {
    e.preventDefault();
    if(!novaMov.produto_id) return alert("Selecione um produto");
    setLoading(true);
    try {
      await api.post('/movimentacoes/', novaMov, { headers: { Authorization: `Bearer ${token}` } });
      setIsModalOpen(false);
      carregarDados();
    } catch (err) { alert("Erro: " + (err.response?.data?.detail || "Erro desconhecido")); }
    finally { setLoading(false); }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-black text-slate-800">Movimentações</h1>
          <p className="text-slate-400 font-medium">Histórico de fluxo de estoque</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-slate-900 text-white px-8 py-4 rounded-3xl font-bold hover:bg-black shadow-2xl transition-all flex items-center gap-3">
          <Plus size={24} /> Nova Operação
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50 border-b border-slate-100">
            <tr>
              <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest">Data / Produto</th>
              <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest">Tipo</th>
              <th className="p-6 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Qtd</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {movs.map(m => (
              <tr key={m.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-slate-100 p-2.5 rounded-xl text-slate-400"><Package size={20}/></div>
                    <div>
                      <p className="font-bold text-slate-800">ID Produto: {m.produto_id}</p>
                      <span className="text-[10px] font-black text-slate-400 flex items-center gap-1 uppercase tracking-tighter">
                        <Calendar size={10}/> {new Date(m.data).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="p-6">
                  <span className={`px-4 py-2 rounded-full font-black text-[10px] uppercase flex items-center w-fit gap-2 ${m.tipo === 'entrada' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                    {m.tipo === 'entrada' ? <ArrowUpCircle size={14}/> : <ArrowDownCircle size={14}/>} {m.tipo}
                  </span>
                </td>
                <td className="p-6 text-right font-black text-xl text-slate-800">{m.quantidade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-6 z-50">
          <div className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-12 relative animate-in zoom-in duration-300">
            <h2 className="text-3xl font-black text-slate-800 mb-8">Registrar Fluxo</h2>
            <form onSubmit={handleSalvar} className="space-y-6">
              <select required className="w-full p-5 rounded-3xl bg-slate-100 border-none outline-none font-bold text-slate-600 appearance-none"
                value={novaMov.produto_id} onChange={e => setNovaMov({...novaMov, produto_id: parseInt(e.target.value)})}>
                <option value="">Selecione o Produto</option>
                {prods.map(p => <option key={p.id} value={p.id}>{p.nome} ({p.codigo})</option>)}
              </select>

              <div className="grid grid-cols-2 gap-4">
                <button type="button" onClick={() => setNovaMov({...novaMov, tipo: 'entrada'})}
                  className={`p-5 rounded-[1.5rem] font-black transition-all ${novaMov.tipo === 'entrada' ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'bg-slate-100 text-slate-400'}`}>ENTRADA</button>
                <button type="button" onClick={() => setNovaMov({...novaMov, tipo: 'saida'})}
                  className={`p-5 rounded-[1.5rem] font-black transition-all ${novaMov.tipo === 'saida' ? 'bg-red-600 text-white shadow-lg shadow-red-200' : 'bg-slate-100 text-slate-400'}`}>SAÍDA</button>
              </div>

              <input type="number" placeholder="Quantidade" className="w-full p-5 rounded-3xl bg-slate-100 border-none outline-none font-black text-lg"
                value={novaMov.quantidade} onChange={e => setNovaMov({...novaMov, quantidade: parseInt(e.target.value)})} required min="1" />

              <button type="submit" disabled={loading} className="w-full bg-slate-900 text-white font-black py-6 rounded-[2rem] hover:bg-black transition-all flex items-center justify-center gap-3">
                {loading ? <Loader2 className="animate-spin" /> : 'Confirmar Lançamento'}
              </button>
              <button type="button" onClick={() => setIsModalOpen(false)} className="w-full text-slate-400 font-bold">Voltar</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}