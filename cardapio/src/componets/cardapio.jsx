export default function Cardapio() {
    // Componente de Cardápio simples que lista produtos.
    // Ao clicar em "adicionar", disparamos um evento personalizado no "window"
    // para que outros microfrontends (ex.: Pedidos/Container) possam reagir.
    const produtos = [
        { nome: 'Macarrão', emoji: '🍝', descricao: 'massa al dente, molho saboroso, bem temperado, porção farta' },
        { nome: 'Pizza', emoji: '🍕', descricao: 'massa crocante, molho de tomate fresco, queijo derretido e cobertura à escolha' },
        { nome: 'Salada', emoji: '🥗', descricao: 'folhas frescas, legumes variados, temperos leves' },
        { nome: 'Lasanha', emoji: '🧀', descricao: 'camadas de massa, molho e queijo, recheio cremoso, gratinada e saborosa' },
    ];

    return (
        <div>
            <h2>Cardápio</h2>
            <ul>
                {produtos.map((produto) => (
                    <li key={produto.nome} style={{ marginBottom: 12, listStyle: 'none' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <span style={{ fontSize: 18 }}>
                                    {produto.emoji} {produto.nome}
                                </span>
                                <button
                                    type="button"
                                    style={{ marginLeft: 16, padding: '4px 10px', borderRadius: 6, border: '1px solid #e0e0e0', cursor: 'pointer' }}
                                    onClick={() =>
                                        // Dispara o evento "adicionarAoCarrinho" com dados do produto
                                        window.dispatchEvent(
                                            new CustomEvent('adicionarAoCarrinho', { detail: produto })
                                        )
                                    }
                                >
                                    ➕ Adicionar
                                </button>
                            </div>
                            <small style={{ color: '#666' }}>{produto.descricao}</small>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}