import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Search, X } from "lucide-react";
import { api } from "../services/api";
import ProductCard from "../components/ProductCard";
import { ErrorState, Loading, EmptyState } from "../components/Feedback";

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [term, setTerm] = useState(params.get("q") || "");
  const [sort, setSort] = useState(params.get("sort") || "newest");
  const category = params.get("category") || "";

  const load = async () => {
    setStatus("loading"); setError("");
    try {
      const [result, cats] = await Promise.all([
        api.products({ q: params.get("q") || "", category, sort, page: params.get("page") || 1 })
          .catch(e => { throw e; }),
        api.categories()
      ]);
      setProducts(result?.data || result?.items || []);
      setCategories(cats?.data || cats?.items || []);
      setStatus("ready");
    } catch(e) { setError(e.message); setStatus("error"); }
  };
  useEffect(() => { load(); }, [params.toString(), sort]);

  const submit = e => { e.preventDefault(); const next = new URLSearchParams(params); term ? next.set("q", term) : next.delete("q"); setParams(next); };
  const chooseCategory = value => { const next = new URLSearchParams(params); value ? next.set("category", value) : next.delete("category"); setParams(next); };
  return <div className="container page-section">
    <div className="page-intro"><span className="eyebrow eyebrow-dark">CATÁLOGO</span><h1>Explore os produtos</h1><p>Descubra artigos disponíveis no Mercado Livre.</p></div>
    <div className="shop-toolbar">
      <form className="shop-search" onSubmit={submit}><Search size={18}/><input value={term} onChange={e => setTerm(e.target.value)} placeholder="Pesquisar no catálogo"/><button>Pesquisar</button></form>
      <label className="sort-control"><SlidersHorizontal size={17}/><select value={sort} onChange={e => setSort(e.target.value)}><option value="newest">Mais recentes</option><option value="price_asc">Menor preço</option><option value="price_desc">Maior preço</option><option value="name_asc">Nome: A–Z</option></select></label>
    </div>
    <div className="shop-layout">
      <aside className="filters"><div className="filter-heading">Categorias <SlidersHorizontal size={16}/></div><button className={!category ? "filter-option active" : "filter-option"} onClick={() => chooseCategory("")}>Todas as categorias</button>{categories.map(c => <button key={c.id} className={category === c.slug ? "filter-option active" : "filter-option"} onClick={() => chooseCategory(c.slug)}>{c.name}</button>)}</aside>
      <div className="shop-results">
        <div className="results-heading"><span>{status === "ready" ? `${products.length} produtos` : "Catálogo"}</span>{(category || params.get("q")) && <button className="clear-filters" onClick={() => {setParams({});setTerm("");}}><X size={14}/> Limpar filtros</button>}</div>
        {status === "loading" ? <Loading label="A carregar catálogo..."/> : status === "error" ? <ErrorState message={error} onRetry={load}/> : products.length ? <div className="product-grid">{products.map(p => <ProductCard key={p.id} product={p}/>)}</div> : <EmptyState title="Nenhum produto encontrado" message="Experimente alterar a pesquisa ou escolher outra categoria."/>}
      </div>
    </div>
  </div>;
}