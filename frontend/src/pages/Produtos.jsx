// ... (mantenha os imports)
export default function Produtos() {
  // ... (mantenha os estados)

  const handleSalvar = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Conversão de moeda brasileira para banco de dados
      const dados = { 
        ...form, 
        preco_custo: parseFloat(String(form.preco_custo).replace(',', '.')), 
        preco_venda: parseFloat(String(form.preco_venda).replace(',', '.')), 
        estoque_minimo: parseInt(form.estoque_minimo) 
      };
      
      if (form.id) {
        await api.put(`/produtos/${form.id}`, dados);
      } else {
        await api.post('/produtos/', dados); // O api.js cuida do token!
      }
      
      setIsModalOpen(false);
      setForm(estadoInicial);
      carregarProdutos();
    } catch (err) { 
      alert(err.response?.data?.detail || "Erro na operação"); 
    } finally { setLoading(false); }
  };

  // ... (resto do componente se mantém igual)
}