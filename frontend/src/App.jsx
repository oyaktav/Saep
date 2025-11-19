import { useState, useEffect } from 'react'
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/'
})

function App() {
  const [products, setProducts] = useState([])
  
  // Estados dos formulários
  const [productForm, setProductForm] = useState({ code: '', name: '', min_stock: 5 })
  const [moveForm, setMoveForm] = useState({ product: '', type: 'IN', quantity: 1 })

  useEffect(() => { fetchProducts() }, [])

  const fetchProducts = async () => {
    try {
      const response = await api.get('products/')
      setProducts(response.data)
    } catch (error) {
      console.error("Erro conexão", error)
    }
  }

  // Cadastro de Produto
  const handleCreateProduct = async () => {
    if (!productForm.code || !productForm.name) return alert("Preencha os dados obrigatórios.")
    
    try {
      await api.post('products/', {
        ...productForm,
        current_stock: 0,
        specifications: {} 
      })
      alert("Produto salvo!")
      setProductForm({ code: '', name: '', min_stock: 5 }) 
      fetchProducts()
    } catch (error) {
      alert("Erro: Código duplicado ou falha no servidor.")
    }
  }

  // Movimentação de Estoque
  const handleMoveStock = async () => {
    if (!moveForm.product) return alert("Selecione um produto.")
    
    try {
      await api.post('movements/', {
        product: moveForm.product,
        quantity: parseInt(moveForm.quantity),
        type: moveForm.type 
      })
      fetchProducts()
    } catch (error) {
      alert("Erro ao registrar movimentação.")
    }
  }

  return (
    <div className="container">
      <h1>Controle de Estoque</h1>

      {/* SEÇÃO 1: CADASTRO */}
      <div className="section-box">
        <h3>Cadastrar Novo Produto</h3>
        <div className="form-group">
          <input 
            placeholder="Código" 
            value={productForm.code}
            onChange={e => setProductForm({...productForm, code: e.target.value})}
            style={{ maxWidth: '100px' }}
          />
          <input 
            placeholder="Nome do Produto" 
            value={productForm.name}
            onChange={e => setProductForm({...productForm, name: e.target.value})}
            style={{ flex: 2 }}
          />
          <input 
            type="number" 
            placeholder="Estoque Mín." 
            value={productForm.min_stock}
            onChange={e => setProductForm({...productForm, min_stock: e.target.value})}
            style={{ maxWidth: '100px' }}
          />
          <button onClick={handleCreateProduct}>SALVAR</button>
        </div>
      </div>

      {/* SEÇÃO 2: MOVIMENTAÇÃO */}
      <div className="section-box">
        <h3>Registrar Entrada / Saída</h3>
        <div className="form-group">
          <select 
            value={moveForm.product}
            onChange={e => setMoveForm({...moveForm, product: e.target.value})}
            style={{ flex: 2 }}
          >
            <option value="">-- Selecione o Produto --</option>
            {products.map(p => (
              <option key={p.id} value={p.id}>{p.code} - {p.name}</option>
            ))}
          </select>

          <select 
            value={moveForm.type}
            onChange={e => setMoveForm({...moveForm, type: e.target.value})}
            style={{ maxWidth: '120px' }}
          >
            <option value="IN">Entrada (+)</option>
            <option value="OUT">Saída (-)</option>
          </select>

          <input 
            type="number" 
            placeholder="Qtd" 
            value={moveForm.quantity}
            onChange={e => setMoveForm({...moveForm, quantity: e.target.value})}
            style={{ maxWidth: '80px' }}
          />

          <button className="btn-orange" onClick={handleMoveStock}>REGISTRAR</button>
        </div>
      </div>

      {/* SEÇÃO 3: TABELA */}
      <div className="section-box">
        <h3>Relatório de Estoque</h3>
        <table>
          <thead>
            <tr>
              <th style={{ width: '15%' }}>Código</th>
              <th>Produto</th>
              <th style={{ width: '10%' }}>Mín.</th>
              <th style={{ width: '10%' }}>Atual</th>
              <th style={{ width: '15%' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id} className={p.is_low_stock ? 'row-alert' : ''}>
                <td>{p.code}</td>
                <td>{p.name}</td>
                <td>{p.min_stock}</td>
                <td>{p.current_stock}</td>
                <td>
                  {p.is_low_stock ? 
                    <span className="status-alert">BAIXO</span> : 
                    <span className="status-ok">NORMAL</span>
                  }
                </td>
              </tr>
            ))}
            {products.length === 0 && (
               <tr><td colSpan="5" style={{textAlign: 'center'}}>Nenhum registro encontrado.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App