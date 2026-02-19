import React, { useEffect, useState } from 'react';
import api from '../api';
import { Trash2, User, Mail, UserPlus, X, Save, Loader2 } from 'lucide-react';

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem('token');

  const [novoUser, setNovoUser] = useState({ nome: '', email: '', senha: '' });

  const carregarUsuarios = async () => {
    try {
      const res = await api.get('/usuarios/', { headers: { Authorization: `Bearer ${token}` } });
      setUsuarios(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { carregarUsuarios(); }, []);

  const handleCadastrar = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Usamos a rota pública /usuarios/ para cadastrar novos membros
      await api.post('/usuarios/', novoUser);
      alert("Usuário cadastrado com sucesso!");
      setIsModalOpen(false);
      setNovoUser({ nome: '', email: '', senha: '' });
      carregarUsuarios();
    } catch (err) {
      alert(err.response?.data?.detail || "Erro ao cadastrar");
    } finally { setLoading(false); }
  };

  const handleDeletar = async (id) => {
    if (window.confirm("Bloquear acesso deste usuário permanentemente?")) {
      await api.delete(`/usuarios/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      carregarUsuarios();
    }
  };

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tight">Equipe</h1>
          <p className="text-slate-400 font-medium">Controle de quem acessa o seu patrimônio</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-8 py-3.5 rounded-2xl font-black hover:bg-blue-700 shadow-xl transition-all flex items-center gap-2"
        >
          <UserPlus size={22} /> Novo Usuário
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {usuarios.map(u => (
          <div key={u.id} className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center justify-between group hover:shadow-2xl transition-all">
            <div className="flex items-center gap-5">
              <div className="bg-slate-100 p-4 rounded-3xl text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <User size={28} />
              </div>
              <div>
                <h3 className="font-black text-slate-800 text-xl">{u.nome}</h3>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{u.email}</p>
              </div>
            </div>
            <button onClick={() => handleDeletar(u.id)} className="text-slate-200 hover:text-red-500 p-3 transition-all"><Trash2 size={22}/></button>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-6 z-50">
          <div className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-12 animate-in zoom-in duration-300">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-black text-slate-800">Novo Acesso</h2>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400"><X size={24}/></button>
            </div>
            <form onSubmit={handleCadastrar} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase ml-1 mb-1 block">Nome Completo</label>
                <input required className="w-full p-5 rounded-3xl bg-slate-100 border-none outline-none font-bold" 
                  value={novoUser.nome} onChange={e => setNovoUser({...novoUser, nome: e.target.value})} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase ml-1 mb-1 block">E-mail de Login</label>
                <input type="email" required className="w-full p-5 rounded-3xl bg-slate-100 border-none outline-none font-bold" 
                  value={novoUser.email} onChange={e => setNovoUser({...novoUser, email: e.target.value})} />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase ml-1 mb-1 block">Senha Inicial</label>
                <input type="password" required className="w-full p-5 rounded-3xl bg-slate-100 border-none outline-none font-bold" 
                  value={novoUser.senha} onChange={e => setNovoUser({...novoUser, senha: e.target.value})} />
              </div>
              <button type="submit" disabled={loading} className="w-full bg-slate-900 text-white font-black py-6 rounded-[2rem] hover:bg-black transition-all flex items-center justify-center gap-3">
                {loading ? <Loader2 className="animate-spin" /> : <Save size={24}/>} Liberar Acesso
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}