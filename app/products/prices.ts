// Oaklam category listings do not specify the billing unit.
const rates: Record<string, number> = {
  "WPC Louvers": 10300,
  Decking: 10300,
  "HPL Panels": 8960,
};

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function productPrice(category: string) {
  const price = rates[category];
  return price === undefined ? null : rupees.format(price);
}
