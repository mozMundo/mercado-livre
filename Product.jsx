import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, ShoppingCart, ShieldCheck, Truck } from "lucide-react";
import { api } from "../services/api";
import { useStore } from "../context/StoreContext";
import { ErrorState, Loading } from "../components/Feedback";
import { formatMzn } from "../utils";

export default function Product() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useStore();

  const load = () => { setStatus("loading"); api.product(slug).then(r => {setProduct(r?.data || r);setStatus("ready");}).catch(e => {setError(e.message);setStatus("error");}); };
  useEffect(() => { load(); }, [slug]);
  if (status === "loading") return <div className="container page-section"><Loading label="A carregar produto..."/></div>;
  if (status === "error") return <div className="container page-section"><ErrorState message={error} onRetry={load}/></div>;
  const available = product.stock_status !== "out_of_stock" && product.available !== false;
  return <div className="container page-section">
    <div className="breadcrumbs"><Link to="/">Início</Link><ChevronRight size={14}/><Link to="/loja">Loja</Link><ChevronRight size={14}/><span>{product.name}</span></div>
    <div className="product-detail">
      <div className="detail-image">{product.image_url ? <img src={product.image_url} alt={product.name}/> : <div className="image-unavailable">Imagem indisponível</div>}</div>
      <div className="detail-info">
        <span className="eyebrow eyebrow-dark">{product.category?.name || "PRODUTO"}</span>
        <h1>{product.name}</h1>
        <div className="detail-price">{formatMzn(product.price)}</div>
        <p className="detail-description">{product.description}</p>
        <div className={`availability ${available ? "available" : "unavailable"}`}>{available ? "Disponível para encomenda" : "Produto indisponível"}</div>
        <div className="quantity-row"><span>Quantidade</span><div className="quantity-control"><button onClick={() => setQuantity(q => Math.max(1,q-1))}>−</button><b>{quantity}</b><button onClick={() => setQuantity(q => Math.min(Number(product.stock_quantity || 99),q+1))}>+</button></div></div>
        <button className="button button-dark add-detail" disabled={!available} onClick={() => addToCart(product, quantity)}><ShoppingCart size={18}/> Adicionar ao carrinho</button>
        <div className="detail-promises"><div><Truck/><span><b>Entrega pelo fornecedor</b><small>Condições apresentadas na encomenda.</small></span></div><div><ShieldCheck/><span><b>Pagamento e-Mola</b><small>Confirmação através do sistema de pagamento.</small></span></div></div>
        {product.supplier?.name && <p className="supplier-name">Fornecedor: {product.supplier.name}</p>}
      </div>
    </div>
  </div>;
}