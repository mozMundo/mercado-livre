import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { CheckCircle2, Clock3, RefreshCw } from "lucide-react";
import { api } from "../services/api";
import { formatMzn } from "../utils";
import { Loading, ErrorState } from "../components/Feedback";

export default function Payment() {
  const { id } = useParams();
  const location = useLocation();
  const [payment, setPayment] = useState(location.state?.order || null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const load = () => { setStatus("loading"); api.paymentStatus(id).then(r => {setPayment(r?.data || r);setStatus("ready");}).catch(e => {setError(e.message);setStatus("error");}); };
  useEffect(() => { load(); }, [id]);
  if (status === "loading") return <div className="container page-section"><Loading label="A consultar o estado do pagamento..."/></div>;
  if (status === "error") return <div className="container page-section"><ErrorState message={error} onRetry={load}/></div>;
  const paid = ["paid","completed","success"].includes(String(payment?.status || "").toLowerCase());
  return <div className="container page-section"><div className="payment-result">
    {paid ? <CheckCircle2 className="payment-success" size={54}/> : <Clock3 size={54}/>}
    <span className="eyebrow eyebrow-dark">ESTADO DO PAGAMENTO</span><h1>{paid ? "Pagamento confirmado" : "Pagamento em processamento"}</h1>
    <p>{paid ? "O pagamento foi confirmado. A sua encomenda será encaminhada para processamento." : "Siga as instruções apresentadas pelo e-Mola. Pode atualizar o estado desta operação."}</p>
    {payment?.amount != null && <strong className="payment-amount">{formatMzn(payment.amount)}</strong>}
    {payment?.reference && <p>Referência: <b>{payment.reference}</b></p>}
    <button className="button button-dark" onClick={load}><RefreshCw size={16}/> Atualizar estado</button>
    <Link to="/acompanhar" className="text-link">Acompanhar encomenda</Link>
  </div></div>;
}