import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { formatMzn } from "../utils";

export default function Cart() {
  const { cart, subtotal, updateQuantity, removeFromCart } = useStore();
  const navigate = useNavigate();
  return <div className="container page-section">
    <div className="page-intro"><span className="eyebrow eyebrow-dark">A SUA COMPRA</span><h1>Carrinho de compras</h1><p>Reveja os artigos antes de finalizar a encomenda.</p></div>
    {!cart.length ? <div className="empty-cart"><ShoppingBag size={42}/><h2>O seu carrinho está vazio</h2><p>Explore o catálogo e adicione os produtos que pretende comprar.</p><Link to="/loja" className="button button-dark">Explorar produtos <ArrowRight size={17}/></Link></div> :
      <div className="cart-layout"><div className="cart-items">{cart.map(item => <article className="cart-item" key={item.id}><div className="cart-item-image">{item.image ? <img src={item.image} alt={item.name}/> : <ShoppingBag/>}</div><div className="cart-item-info"><Link to={`/produto/${item.slug}`}>{item.name}</Link><small>{item.supplierName || "Fornecedor parceiro"}</small><b>{formatMzn(item.price)}</b><div className="quantity-control"><button onClick={() => updateQuantity(item.id,item.quantity-1)}><Minus size={13}/></button><b>{item.quantity}</b><button onClick={() => updateQuantity(item.id,item.quantity+1)}><Plus size={13}/></button></div></div><button className="remove-item" onClick={() => removeFromCart(item.id)} aria-label="Remover artigo"><Trash2 size={18}/></button></article>)}</div>
        <aside className="order-summary"><h3>Resumo da encomenda</h3><div><span>Subtotal</span><b>{formatMzn(subtotal)}</b></div><div><span>Entrega</span><span>A calcular</span></div><div className="summary-total"><span>Total estimado</span><strong>{formatMzn(subtotal)}</strong></div><p>O custo e prazo de entrega serão confirmados conforme o fornecedor e o destino.</p><button className="button button-dark button-full" onClick={() => navigate("/finalizar")}>Continuar para pagamento <ArrowRight size={17}/></button><Link to="/loja" className="continue-shopping">Continuar a comprar</Link></aside></div>}
  </div>;
}