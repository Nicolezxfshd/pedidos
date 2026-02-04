import { useEffect, useState } from 'react';

export default function Order() {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    const handler = (e) => {
      const produto = e?.detail;
      if (!produto) return;
      // Normaliza para objeto { nome, emoji }
      const item =
        typeof produto === 'string'
          ? { nome: produto, emoji: '🛒' }
          : { nome: produto?.nome || String(produto), emoji: produto?.emoji || '🛒' };
      setItens((prev) => [...prev, item]);
    };
    window.addEventListener('adicionarAoCarrinho', handler);
    return () => window.removeEventListener('adicionarAoCarrinho', handler);
  }, []);

  const remover = (index) => {
    setItens((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div>
      <h2>🧾 Pedido</h2>
      {itens.length === 0 ? (
        <p>Nenhum item adicionado.</p>
      ) : (
        <ul>
          {itens.map((item, idx) => (
            <li key={`${item?.nome || item}-${idx}`} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8, listStyle: 'none' }}>
              <span style={{ fontSize: 18 }}>{item.emoji}</span>
              <span>{item.nome || String(item)}</span>
              <button
                type="button"
                onClick={() => remover(idx)}
                style={{ marginLeft: 'auto', padding: '4px 10px', borderRadius: 6, border: '1px solid #e0e0e0', cursor: 'pointer' }}
              >
                ❌ Remover
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
