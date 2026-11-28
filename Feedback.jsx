import React from "react";
import { AlertCircle, RefreshCw, PackageSearch } from "lucide-react";

export function Loading({ label = "A carregar..." }) {
  return <div className="feedback"><span className="spinner"/><p>{label}</p></div>;
}
export function ErrorState({ message, onRetry }) {
  return <div className="feedback"><AlertCircle size={30}/><h3>Não foi possível carregar</h3><p>{message}</p>{onRetry && <button className="button button-dark" onClick={onRetry}><RefreshCw size={16}/> Tentar novamente</button>}</div>;
}
export function EmptyState({ title = "Ainda não há produtos disponíveis", message = "Volte a consultar em breve." }) {
  return <div className="feedback"><PackageSearch size={34}/><h3>{title}</h3><p>{message}</p></div>;
}