/** Prices in US dollars. Edit them here. The deposit is also written out in rooms.terms in content.ts. */
export const PRICES = { private: 4400, shared: 3900 } as const;
/** What each guest pays to save a spot. It is part of the full price. */
export const DEPOSIT = 800;

export const usd = (n: number) => "$" + n.toLocaleString("en-US");
