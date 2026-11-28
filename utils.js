export const formatMzn = value => new Intl.NumberFormat("pt-MZ", {
  style: "currency", currency: "MZN", maximumFractionDigits: 2
}).format(Number(value || 0));

export const getErrorMessage = error => error?.message || "Ocorreu um erro inesperado.";
