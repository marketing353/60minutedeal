// Sales and use tax rates for the towns on the area pages. Filled from CDTFA's
// published rate list only; a town without a verified rate is left out and its
// page simply skips the tax question.
export interface TaxRate { slug: string; label: string; rate: string; asOf: string }

export const TAX_RATES: TaxRate[] = [];
