import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import { Login, Account } from "./pages/Account";
import Track from "./pages/Track";
import { Supplier, Contacts, Help, Delivery, Legal } from "./pages/Info";

function NotFound() {
  return <div className="container page-section empty-cart"><h1>Página não encontrada</h1><p>A página que procura não está disponível.</p><a className="button button-dark" href="/">Voltar ao início</a></div>;
}
export default function App() {
  return <Routes><Route element={<Layout/>}>
    <Route index element={<Home/>}/><Route path="loja" element={<Shop/>}/><Route path="produto/:slug" element={<Product/>}/>
    <Route path="carrinho" element={<Cart/>}/><Route path="finalizar" element={<Checkout/>}/><Route path="pagamento/:id" element={<Payment/>}/>
    <Route path="entrar" element={<Login/>}/><Route path="conta" element={<Account/>}/><Route path="acompanhar" element={<Track/>}/>
    <Route path="fornecedores" element={<Supplier/>}/><Route path="contactos" element={<Contacts/>}/><Route path="ajuda" element={<Help/>}/>
    <Route path="entregas" element={<Delivery/>}/><Route path="termos" element={<Legal/>}/><Route path="privacidade" element={<Legal privacy/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Route></Routes>;
}