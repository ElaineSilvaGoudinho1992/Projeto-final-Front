import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(12);
  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/passwords/history');
      const data = await response.json();
      setHistory(data);
    } catch (error) {
      console.error("Erro ao buscar histórico", error);
    }
  };
  
  useEffect(() => {
    // call fetchHistory asynchronously to avoid synchronous setState in effect body
    const fetchOnMount = async () => {
      await fetchHistory();
    };
    fetchOnMount();
  }, []);
  
  const handleGenerate = async () => {
    try {
      const response = await fetch('http://localhost:3000/api/passwords/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ length })
      });
      const data = await response.json();
      setPassword(data.value);
      fetchHistory(); // Atualiza o histórico
    } catch (error) {
      console.error("Erro ao gerar senha", error);
    }
  };
  
  const statusLabel = password ? 'Senha pronta' : 'Aguardando';

  return (
    <div className="page">
      <header className="hero">
        <div className="hero__text">
          <p className="eyebrow">Gerador</p>
          <h1>Senhas fortes, em segundos.</h1>
          <p className="subtitle">
            Ajuste o tamanho, gere uma senha e acompanhe o historico recente
            sem perder o ritmo.
          </p>
        </div>
        <div className="hero__badge">
          <span className="badge">Rapido, direto, sem complicacao</span>
        </div>
      </header>

      <main className="layout">
        <section className="panel panel--generator" aria-labelledby="generator-title">
          <div className="panel__head">
            <h2 id="generator-title">Gerar senha</h2>
            <span className="status-pill">{statusLabel}</span>
          </div>

          <div className="password-card">
            <p className="password-label">Sua senha</p>
            <div className="password-value">{password || 'Clique em gerar'}</div>
          </div>

          <div className="controls">
            <label className="range">
              <span className="range__label">Tamanho</span>
              <div className="range__row">
                <input
                  type="range"
                  min="6"
                  max="32"
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                />
                <span className="range__value">{length}</span>
              </div>
            </label>
            <button className="primary" onClick={handleGenerate}>
              Gerar nova senha
            </button>
          </div>

          <p className="hint">
            Dica: salve senhas longas em um gerenciador para mais seguranca.
          </p>
        </section>

        <section className="panel panel--history" aria-labelledby="history-title">
          <div className="panel__head">
            <h2 id="history-title">Historico recente</h2>
            <span className="count">{history.length} itens</span>
          </div>
          <ul className="history-list">
            {history.length === 0 ? (
              <li className="history-empty">Nenhuma senha gerada ainda.</li>
            ) : (
              history.map((item) => (
                <li key={item.id} className="history-item">
                  <span className="history-value">{item.value}</span>
                  <span className="history-meta">{item.length} caracteres</span>
                </li>
              ))
            )}
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App;