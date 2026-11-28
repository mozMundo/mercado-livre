import React, { useState } from "react";
import { Search, PackageCheck } from "lucide-react";
import { api } from "../services/api";
import { Loading, ErrorState, EmptyState } from "../components/Feedback";
import { formatMzn } from "../utils";
import { useSearchParams } from "react-router-dom";

export default function Track() {
  const [params] = useSearchParams();
  const [reference,setReference] = useState(params.get("id")||"");
  const [order,setOrder] = useState(null);
  const [status,setStatus] = useState("idle");
  const [error,setError] = useState("");
  const search = async e => {e.preventDefault();if(!reference.trim())return;setStatus("loading");setError("");try{const r=await api.order(reference.trim());setOrder(r?.data||r);setStatus("ready");}catch(e){setError(e.message);setStatus("error");}};
  return <div className="container page-section narrow-page"><div className="page-intro"><span className="eyebrow eyebrow-dark">ACOMPANHAMENTO</span><h1>Onde está a sua encomenda?</h1><p>Introduza a referência da encomenda para consultar o estado.</p></div>
    <form className="track-form" onSubmit={search}><input value={reference} onChange={e=>setReference(e.target.value)} placeholder="Referência da encomenda" required/><button className="button button-dark"><Search size={17}/> Consultar</button></form>
    {status==="loading"&&<Loading label="A procurar encomenda..."/>}{status==="error"&&<ErrorState message={error} onRetry={search}/>}
    {status==="ready"&&order&&<div className="tracking-card"><PackageCheck size={30}/><h2>Encomenda #{order.order_number||order.id}</h2><span className="order-status">{order.status}</span><p>Total: <b>{formatMzn(order.total)}</b></p>{order.tracking_code&&<p>Código de rastreio: <b>{order.tracking_code}</b></p>}{order.supplier?.name&&<p>Fornecedor: {order.supplier.name}</p>}</div>}
  </div>;
}