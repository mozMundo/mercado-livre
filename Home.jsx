import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Truck, Headphones, Smartphone } from "lucide-react";
import { api } from "../services/api";
import ProductCard from "../components/ProductCard";
import { ErrorState, Loading, EmptyState } from "../components/Feedback";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");

  const load = async () => {
    setStatus("loading"); setError("");
    try {
      const [featured, cats] = await Promise.all([api.featured(), api.categories()]);
      setProducts(featured?.data || featured?.items || []);
      setCategories(cats?.data || cats?.items || []);
      setStatus("ready");
    } catch (e) { setError(e.message); setStatus("error"); }
  };
  useEffect(() => { load(); }, []);

  return <>
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-copy">
          <span className="eyebrow"><span/> O SEU MERCADO ONLINE</span>
          <h1>Encontre o que<br/><em>procura.</em></h1>
          <p>Descubra produtos de várias categorias, compare opções e faça as suas compras com comodidade.</p>
          <div className="hero-actions"><Link to="/loja" className="button button-light">Explorar produtos <ArrowRight size={18}/></Link><Link to="/fornecedores" className="hero-text-link">Vender connosco</Link></div>
          <div className="hero-note"><ShieldCheck size={16}/> Compras com acompanhamento e suporte.</div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/>
          <div className="hero-tile tile-main"><ShoppingBagGraphic/><span>O mercado<br/>num só lugar.</span></div>
          <div className="hero-tile tile-small tile-top">ESCOLHA<br/><b>COM CONFIANÇA</b></div>
          <div className="hero-tile tile-small tile-bottom">SIMPLES.<br/><b>CONVENIENTE.</b></div>
        </div>
      </div>
    </section>

    <section className="benefits">
      <div className="container benefits-grid">
        <div><span className="benefit-icon"><Truck/></span><div><b>Entrega pelo fornecedor</b><small>Receba no endereço indicado.</small></div></div>
        <div><span className="benefit-icon"><Smartphone/></span><div><b>Pagamento digital</b><small>Pagamento por e-Mola.</small></div></div>
        <div><span className="benefit-icon"><ShieldCheck/></span><div><b>Compra acompanhada</b><small>Informação da sua encomenda.</small></div></div>
        <div><span className="benefit-icon"><Headphones/></span><div><b>Apoio ao cliente</b><small>Estamos aqui para ajudar.</small></div></div>
      </div>
    </section>

    <section className="section container">
      <div className="section-heading"><div><span className="eyebrow eyebrow-dark">EXPLORE O MERCADO</span><h2>Compre por categoria</h2><p>Encontre rapidamente o que precisa.</p></div><Link to="/loja" className="text-link">Ver todas <ArrowRight size={17}/></Link></div>
      {status === "loading" ? <Loading label="A carregar categorias..."/> : status === "error" ? <ErrorState message={error} onRetry={load}/> :
        categories.length ? <div className="category-grid">{categories.map(cat => <Link key={cat.id} to={`/loja?category=${encodeURIComponent(cat.slug)}`} className="category-card"><span className="category-symbol">{cat.icon || "✳"}</span><b>{cat.name}</b><small>Explorar categoria <ArrowRight size={13}/></small></Link>)}</div> :
        <EmptyState title="Categorias em preparação" message="As categorias serão apresentadas assim que forem disponibilizadas pelo catálogo."/>}
    </section>

    <section className="section featured-section">
      <div className="container">
        <div className="section-heading"><div><span className="eyebrow eyebrow-dark">SELEÇÃO DO MERCADO</span><h2>Produtos em destaque</h2><p>Produtos publicados pelos nossos fornecedores.</p></div><Link to="/loja" className="text-link">Ver catálogo <ArrowRight size={17}/></Link></div>
        {status === "loading" ? <Loading label="A carregar produtos..."/> : status === "error" ? <ErrorState message={error} onRetry={load}/> :
          products.length ? <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product}/>)}</div> :
          <EmptyState title="O catálogo está a ser ligado" message="Ainda não existem produtos publicados. Os artigos aparecerão aqui quando os fornecedores forem integrados."/>}
      </div>
    </section>

    <section className="supplier-cta"><div className="container supplier-cta-inner"><div><span className="eyebrow">PARCERIAS COMERCIAIS</span><h2>Tem produtos para vender?</h2><p>Junte-se ao Mercado Livre e alcance novos clientes através da nossa loja online.</p></div><Link to="/fornecedores" className="button button-light">Conhecer parceria <ArrowRight size={18}/></Link></div></section>
  </>;
}

function ShoppingBagGraphic() {
  return <div className="bag-graphic"><div className="bag-handle"/><div className="bag-body"><span>ML</span></div></div>;
}