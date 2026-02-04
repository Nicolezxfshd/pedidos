import Head from "next/head";
import dynamic from "next/dynamic";
import styles from "@/styles/Home.module.css";

// Imports dinâmicos via Module Federation.
// ssr: false garante que estes remotes sejam carregados apenas no cliente,
// evitando problemas de renderização no servidor.
const Menu = dynamic(() => import("cardapio/Menu"), { ssr: false, loading: () => <p>Carregando Cardápio...</p> });
const Order = dynamic(() => import("pedidos/Order"), { ssr: false, loading: () => <p>Carregando Pedido...</p> });

function Home() {
  return (
    <>
      <Head>
        <title>Restaurante Sabores da Vila</title>
        <meta name="description" content="Restaurante Sabores da Vila - integração de Cardápio e Pedidos" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={styles.page}>
        <main className={styles.main}>
          <h1>Restaurante Sabores da Vila</h1>
          <p>Escolha seu prato e acompanhe seu pedido em tempo real.</p>
          {/* Layout em grid para exibir os dois microfrontends lado a lado */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, width: '100%' }}>
            <section style={{ border: '1px solid #eaeaea', borderRadius: 8, padding: 16 }}>
              <h2>Cardápio</h2>
              <Menu />
            </section>
            <section style={{ border: '1px solid #eaeaea', borderRadius: 8, padding: 16 }}>
              <h2>Pedido</h2>
              <Order />
            </section>
          </div>
        </main>
      </div>
    </>
  );
}

// Exporta a página com SSR desativado para manter o app leve e evitar conflitos de contexto no servidor
export default dynamic(() => Promise.resolve(Home), { ssr: false, loading: () => <p style={{ padding: 16 }}>Carregando...</p> });
