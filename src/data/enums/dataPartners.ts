import type { EnumValue } from '@site/src/components/EnumWidget';

// Source: "Data partners list for Matched audience" response in
// _partials/audience-api/audience-matched-data-partners.mdx. Per that
// endpoint's own description, "Data partners shown are based on active
// configurations" — this list may grow/change and isn't guaranteed exhaustive.
// 11 and 12 checked against Stage on 2026-12-11 (ABM returns 12 RevOptimal; the
// HCP planner list returns 7, 8, 11, 12). 13 (Audience Synergy) is ICT-only and
// lives in hcpDataPartners.ts with the ICT docs.
export const dataPartners: EnumValue[] = [
  { id: 7, label: 'Healthlink ID' },
  { id: 8, label: 'Data360 ID' },
  { id: 10, label: 'IQVIA ID' },
  { id: 11, label: 'Purple Lab ID' },
  { id: 12, label: 'RevOptimal ID' },
];
