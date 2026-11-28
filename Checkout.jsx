import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Smartphone, ShieldCheck } from "lucide-react";
import { useStore } from "../context/StoreContext";
import { api } from "../services/api";
import { formatMzn } from "../utils";

export default function Checkout() {
  const { cart, subtotal, clearCart, user } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ full_name: user?.name || "", phone: "", email: user?.email || "", address: "", city: "", notes: "" });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const change = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const result = await api.checkout({
        customer: form,
        payment_method: "emola",
        items: cart.map(item => ({ product_id: item.id, quantity: item.quantity }))
      });
      const order = result?.data || result;
      clearCart();
      navigate(`/pagamento/${encodeURIComponent(order.payment_id || order.id)}`, { state: { order } });
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  };
  if (!cart.length) return <div className="container page-section empty-cart"><h2>Não existem artigos para finalizar.</h2><button className="button button-dark" onClick={() => navigate("/loja")}>Voltar à loja</button></div>;
  return <div className="container page-section narrow-page">
    <div className="page-intro"><span className="eyebrow eyebrow-dark">FINALIZAÇÃO SEGURA</span><h1>Dados da encomenda</h1><p>Indique os dados necessários para entrega e pagamento.</p></div>
    <form className="checkout-form" onSubmit={submit}>
      <section className="form-panel"><h3>Informações do cliente</h3><div className="form-grid"><label>Nome completo<input name="full_name" required value={form.full_name} onChange={change} autoComplete="name"/></label><label>Telefone e-Mola<input name="phone" required type="tel" inputMode="tel" placeholder="Número associado ao e-Mola" value={form.phone} onChange={change}/></label><label>Email (opcional)<input name="email" type="email" value={form.email} onChange={change} autoComplete="email"/></label><label>Província / Cidade<input name="city" required value={form.city} onChange={change}/></label><label className="field-full">Endereço de entrega<input name="address" required value={form.address} onChange={change} autoComplete="street-address"/></label><label className="field-full">Observações (opcional)<textarea name="notes" rows="3" value={form.notes} onChange={change}/></label></div></section>
      <section className="form-panel payment-panel"><h3>Método de pagamento</h3><div className="payment-choice"><span><Smartphone/></span><div><b>e-Mola</b><small>Pagamento móvel através do número indicado.</small></div><strong>Selecionado</strong></div><p className="secure-note"><ShieldCheck size={16}/> O pedido de pagamento será iniciado pelo sistema seguro do servidor.</p></section>
      <section className="form-panel checkout-total"><div><span>Total dos produtos</span><b>{formatMzn(subtotal)}</b></div><p>O valor da entrega será confirmado de acordo com o fornecedor.</p><div className="summary-total"><span>Total estimado</span><strong>{formatMzn(subtotal)}</strong></div></section>
      {error && <div className="form-error">{error}</div>}
      <button className="button button-dark button-full" disabled={busy}>{busy ? "A processar encomenda..." : "Confirmar encomenda e pagar"}</button>
      <p className="checkout-disclaimer">Ao continuar, confirma que os dados de entrega estão corretos e aceita os termos de compra.</p>
    </form>
  </div>;
}