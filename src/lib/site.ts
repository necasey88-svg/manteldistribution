export const siteConfig = {
  brandName: "Hearthline Supply",
  companyName: "Hearthline Supply Co.",
  tradeSalesEmail: "sales@hearthlinesupply.com",
  dealerSupportEmail: "support@hearthlinesupply.com",
  phone: "(916) 500-0383",
  phoneHref: "tel:+19165000383",
  futureDomainLabel: "Final public domain to be attached before launch",
};

export function mailtoHref(
  email: string,
  subject: string,
  body?: string
) {
  const params = new URLSearchParams({ subject });
  if (body) params.set("body", body);
  return `mailto:${email}?${params.toString()}`;
}
