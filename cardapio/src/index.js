// AVISO: Arquivo residual mantido intencionalmente.
// Em aplicações Next.js, a renderização é gerenciada pelo framework (pasta pages),
// portanto este entrypoint com ReactDOM não é utilizado. Mantido apenas como referência.
import { createRoot } from 'react-dom/client';
import Cardapio from './componets/cardapio.jsx';

const root = createRoot(document.getElementById('root'));
root.render(<Cardapio />);
