import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, ArrowUpRight } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { formatMzn } from "../utils";

export default function ProductCard({ product }) {
  const { addToCart } = useStore();
  const available = product.stock_status !== "out_of_stock" && product.available !== false;
  return <article className="product-card">
    <Link to={`/produto/${encodeURIComponent(product.slug)}`} className="product-image">
      {product.image_url ? <img src={product.image_url} alt={product.name} loading="lazy"/> : <div className="image-unavailable">Imagem indisponível</div>}
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <span className="quick-view"><ArrowUpRight size={17}/></span>
    </Link>
    <div className="product-info">
      {product.category?.name && <span className="product-category">{product.category.name}</span>}
      <Link to={`/produto/${encodeURIComponent(product.slug)}`} className="product-title">{product.name}</Link>
      <div className="product-bottom">
        <strong>{formatMzn(product.price)}</strong>
        <button className="add-cart" disabled={!available} onClick={() => addToCart(product)} aria-label={`Adicionar ${product.name} ao carrinho`}>
          <ShoppingCart size={17}/>
        </button>
      </div>
      {!available && <span className="stock-note">Indisponível</span>}
    </div>
  </article>;
}