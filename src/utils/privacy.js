import { DEFAULT_MIN_GROUP_SIZE } from '../config/constants.js';

export const minGroupSize = () =>
  Number(process.env.ANALYTICS_MIN_GROUP) || DEFAULT_MIN_GROUP_SIZE;

// rows: [{ label, count }]. Groups below k get count:null, suppressed:true.
// If exactly ONE group is hidden, the total would let someone subtract and recover it,
// so we also hide the next-smallest group (complementary suppression).
export function suppressSmallGroups(rows, k = minGroupSize()) {
  const out = rows.map((r) => ({
    label: r.label,
    count: Number(r.count),
    ...(r.lat !== undefined && { lat: r.lat, lng: r.lng }),
    suppressed: false,
  }));
  const hidden = out.filter((r) => r.count < k);
  if (hidden.length === 1) {
    const next = out.filter((r) => !r.suppressed && r.count >= k).sort((a, b) => a.count - b.count)[0];
    if (next) next.suppressed = true;
  }
  for (const r of out) {
    if (r.count < k) r.suppressed = true;
    if (r.suppressed) r.count = null;
  }
  return out;
}
