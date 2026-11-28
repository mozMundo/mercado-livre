import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { useStore } from "../context/StoreContext";
import { Loading, ErrorState, EmptyState } from "../components/Feedback";
import { formatMzn } from "../utils";

export function Login() {
  const [mode,setMode] = useState("login");
  const [form,setForm] = useState({name:"",email:"",password:""});
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);
  const {setUser} = useStore();
  const navigate = useNavigate();
  const change = e => setForm({...form,[e.target.name]:e.target.value});
  const submit = async e => {
    e.preventDefault();setBusy(true);setError("");
    try {
      const result = mode === "login" ? await api.login({email:form.email,password:form.password}) : await api.register(form);
      const data = result?.data || result;
      if (data.access_token) { sessionStorage.setItem("ml_access_token",data.access_token); }
      const profile = data.user || await api.me();
      setUser(profile);navigate("/conta");
    } catch(e) {setError(e.message);} finally {setBusy(false);}
  };
  return <div className="container page-section auth-wrap"><form className="auth-card" onSubmit={submit}><span className="eyebrow eyebrow-dark">ÁREA DO CLIENTE</span><h1>{mode==="login"?"Bem-vindo de volta":"Criar conta"}</h1><p>Aceda às suas encomendas e informações pessoais.</p>
    {mode==="register" && <label>Nome completo<input name="name" required value={form.name} onChange={change}/></label>}
    <label>Email<input type="email" name="email" required value={form.email} onChange={change}/></label><label>Palavra-passe<input type="password" name="password" minLength="8" required value={form.password} onChange={change}/></label>
    {error && <div className="form-error">{error}</div>}<button className="button button-dark button-full" disabled={busy}>{busy?"A processar...":mode==="login"?"Entrar":"Criar conta"}</button>
    <button type="button" className="auth-switch" onClick={()=>{setMode(mode==="login"?"register":"login");setError("");}}>{mode==="login"?"Ainda não tem conta? Criar conta":"Já tem conta? Entrar"}</button>
  </form></div>;
}

export function Account() {
  const {user,signOut} = useStore();
  const [orders,setOrders] = useState([]);
  const [status,setStatus] = useState("loading");
  const [error,setError] = useState("");
  const load = () => {setStatus("loading");api.orders().then(r=>{setOrders(r?.data||r?.items||[]);setStatus("ready");}).catch(e=>{setError(e.message);setStatus("error");});};
  useEffect(()=>{load();},[]);
  return <div className="container page-section"><div className="account-heading"><div><span className="eyebrow eyebrow-dark">A MINHA CONTA</span><h1>Olá{user?.name ? `, ${user.name}` : ""}</h1><p>Consulte as suas encomendas.</p></div><button className="button button-outline" onClick={()=>{signOut();location.href="/";}}>Terminar sessão</button></div>
    <h2 className="subheading">As minhas encomendas</h2>{status==="loading"?<Loading/>:status==="error"?<ErrorState message={error} onRetry={load}/>:orders.length?<div className="orders-list">{orders.map(o=><div className="order-row" key={o.id}><div><b>Encomenda #{o.order_number||o.id}</b><small>{new Date(o.created_at).toLocaleDateString("pt-MZ")}</small></div><span className="order-status">{o.status}</span><strong>{formatMzn(o.total)}</strong><Link to={`/acompanhar?id=${o.id}`}>Detalhes</Link></div>)}</div>:<EmptyState title="Ainda não tem encomendas" message="As suas compras aparecerão aqui."/>}
  </div>;
}