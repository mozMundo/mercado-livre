# Mercado Livre — Frontend de produção

Frontend React + Vite para uma loja online multi-fornecedor, com catálogo dinâmico, carrinho, checkout e-Mola, conta de cliente, acompanhamento de encomendas e área de fornecedores.

## Importante: não inclui dados fictícios
O projeto não contém produtos, preços, fornecedores, avaliações ou encomendas inventadas. O catálogo é carregado exclusivamente do backend. Quando ainda não há produtos, são apresentados estados vazios próprios de uma loja sem catálogo publicado.

## Executar
1. Instalar Node.js 20 ou superior.
2. Extrair o projeto.
3. Executar `npm install`.
4. Copiar `.env.example` para `.env`.
5. Definir `VITE_API_BASE_URL` com a URL do backend.
6. Executar `npm run dev`.
7. Criar versão de produção com `npm run build`; os ficheiros ficam em `dist/`.

## Contrato esperado do backend
A API deve usar JSON e disponibilizar os seguintes endpoints:

- `GET /api/v1/categories` → `{ "data": [{ "id": "...", "name": "...", "slug": "...", "icon": "..." }] }`
- `GET /api/v1/products` → `{ "data": [Product], "meta": { "page": 1, "total": 0 } }`
  - Query: `q`, `category`, `sort`, `page`
- `GET /api/v1/products/featured` → `{ "data": [Product] }`
- `GET /api/v1/products/:slug` → `{ "data": Product }`
- `POST /api/v1/auth/register` → `{ "data": { "access_token": "...", "user": User } }`
- `POST /api/v1/auth/login` → `{ "data": { "access_token": "...", "user": User } }`
- `GET /api/v1/account` → `{ "data": User }`
- `GET /api/v1/orders` → `{ "data": [Order] }`
- `GET /api/v1/orders/:id` → `{ "data": Order }`
- `POST /api/v1/checkout` → cria encomenda e inicia pagamento e-Mola; `{ "data": { "id": "...", "payment_id": "...", "status": "pending" } }`
- `GET /api/v1/payments/:id` → `{ "data": { "status": "pending|paid|failed", "amount": 0, "reference": "..." } }`
- `GET /api/v1/suppliers` → fornecedores aprovados (para futura área de gestão)

### Modelo Product
```json
{
  "id": "uuid",
  "slug": "produto-exemplo",
  "name": "Nome real do produto",
  "description": "Descrição fornecida pelo fornecedor",
  "price": 1250,
  "currency": "MZN",
  "image_url": "https://...",
  "stock_status": "in_stock",
  "available": true,
  "stock_quantity": 12,
  "badge": null,
  "category": { "id": "uuid", "name": "Categoria", "slug": "categoria" },
  "supplier": { "id": "uuid", "name": "Fornecedor" }
}
```

### Modelo Order
```json
{
  "id": "uuid",
  "order_number": "ML-000001",
  "status": "processing",
  "total": 1250,
  "created_at": "2026-11-28T10:00:00Z",
  "tracking_code": null,
  "supplier": { "name": "Fornecedor" }
}
```

## Requisitos críticos do backend
- Nunca expor chaves privadas de e-Mola ou de fornecedores no frontend.
- Validar preços, stock, disponibilidade e totais no servidor; nunca confiar nos valores enviados pelo browser.
- Criar a encomenda com estado pendente e só confirmar após callback/webhook assinado do gateway e-Mola.
- Implementar idempotência no checkout e nos webhooks para evitar cobranças ou encomendas duplicadas.
- Não enviar uma encomenda ao fornecedor até o pagamento estar confirmado.
- Guardar tokens com política de expiração e refresh; este frontend usa `sessionStorage` para o access token.
- Aplicar validação de dados, rate limiting, logs, CORS restrito e proteção contra abuso.
- O fornecedor deve receber apenas os dados necessários à entrega, respeitando consentimento e privacidade.
- Ter políticas reais de venda, entrega, devolução, garantia, privacidade e termos aprovadas antes de abrir a loja.

## Integração dos fornecedores
A importação e sincronização dos catálogos deve acontecer no backend por adaptadores individuais por fornecedor. Cada adaptador converte o formato externo para o modelo interno `Product`. O frontend não deve comunicar diretamente com APIs privadas de fornecedores.

## Pagamentos e-Mola
O checkout já envia `payment_method: "emola"` para o backend e consulta o estado por `payment_id`. Para produção, o backend precisa de contrato/credenciais oficiais do serviço e-Mola, fluxo de autorização, callback/webhook e confirmação do pagamento. A interface não simula pagamento nem declara uma operação como paga sem resposta do servidor.

## Antes de publicar
- Configurar domínio e HTTPS.
- Configurar API real e testar todos os endpoints.
- Configurar contactos oficiais e substituir o email de parceria de exemplo no ficheiro `src/pages/Info.jsx`.
- Inserir textos legais definitivos e aprovados.
- Confirmar direitos de uso do nome e marca “Mercado Livre”; o nome pode conflituar com uma marca conhecida internacionalmente.
- Testar pagamentos em ambiente homologação e depois produção.
