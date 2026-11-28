import React, { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Search, ShoppingBag, Menu, X, UserRound, ChevronDown } from "lucide-react";
import { useStore } from "../context/StoreContext";

export default function Layout() {
  const { cartCount, user } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const submitSearch = e => {
    e.preventDefault();
    navigate(`/loja?q=${encodeURIComponent(search.trim())}`);
    setMobileOpen(false);
  };

  return <>
    <div className="top-strip">COMPRAS ONLINE EM MOÇAMBIQUE <span>•</span> PAGAMENTO POR e-MOLA</div>
    <header className="site-header">
      <div className="header-main container">
        <button className="icon-button mobile-menu" aria-label="Abrir menu" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
        <Link to="/" className="brand" aria-label="Mercado Livre - página inicial">
          <span className="brand-mark"><ShoppingBag size={23}/></span>
          <span className="brand-name">mercado<span>livre</span><small>COMPRAS SEM LIMITES</small></span>
        </Link>
        <form className="search-box" onSubmit={submitSearch}>
          <Search size={19}/>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="O que procura hoje?" aria-label="Pesquisar produtos"/>
          <button type="submit">Pesquisar</button>
        </form>
        <div className="header-actions">
          <Link className="account-link" to={user ? "/conta" : "/entrar"}>
            <UserRound size={20}/><span>{user ? "A minha conta" : "Entrar"}</span>
          </Link>
          <Link className="cart-link" to="/carrinho" aria-label={`Carrinho com ${cartCount} artigos`}>
            <ShoppingBag size={22}/><span>Carrinho</span><b>{cartCount}</b>
          </Link>
        </div>
      </div>
      <nav className={`nav-bar ${mobileOpen ? "nav-open" : ""}`}>
        <div className="container nav-inner">
          <NavLink to="/loja" onClick={() => setMobileOpen(false)}>Todos os produtos</NavLink>
          <NavLink to="/loja?category=eletronicos" onClick={() => setMobileOpen(false)}>Eletrónicos</NavLink>
          <NavLink to="/loja?category=moda" onClick={() => setMobileOpen(false)}>Moda</NavLink>
          <NavLink to="/loja?category=casa" onClick={() => setMobileOpen(false)}>Casa & decoração</NavLink>
          <NavLink to="/loja?category=beleza" onClick={() => setMobileOpen(false)}>Beleza</NavLink>
          <NavLink to="/loja?category=acessorios" onClick={() => setMobileOpen(false)}>Acessórios</NavLink>
          <Link to="/acompanhar" onClick={() => setMobileOpen(false)}>Acompanhar encomenda</Link>
        </div>
      </nav>
    </header>
    <main><Outlet/></main>
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand brand-light"><span className="brand-mark"><ShoppingBag size={22}/></span><span className="brand-name">mercado<span>livre</span><small>COMPRAS SEM LIMITES</small></span></Link>
          <p>Uma experiência de compras simples, conveniente e pensada para Moçambique.</p>
        </div>
        <div><h4>Comprar</h4><Link to="/loja">Todos os produtos</Link><Link to="/carrinho">Carrinho</Link><Link to="/acompanhar">Acompanhar encomenda</Link></div>
        <div><h4>Ajuda</h4><Link to="/ajuda">Centro de ajuda</Link><Link to="/contactos">Contactos</Link><Link to="/entregas">Entregas e devoluções</Link></div>
        <div><h4>Informações</h4><Link to="/termos">Termos e condições</Link><Link to="/privacidade">Privacidade</Link><Link to="/fornecedores">Seja fornecedor</Link></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Mercado Livre. Todos os direitos reservados.</span><span>Pagamento digital • e-Mola</span></div>
    </footer>
  </>;
}