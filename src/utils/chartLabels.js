// Maps English labels embedded in mock chart data to translation keys,
// so chart axes, legends, and tooltips follow the selected language.

const NAME_KEYS = {
  Healthcare: 'cat.healthcare',
  Legal: 'cat.legal',
  Psychological: 'cat.psychological',
  'Protection & Shelter': 'cat.protection',
  Protection: 'cat.protection',
  Completed: 'status.completed',
  'In progress': 'status.progress',
  Assigned: 'status.assigned',
  Unassigned: 'tbl.unassigned',
  Requests: 'tbl.requests',
  Referrals: 'admin.referrals',
};

const MONTH_KEYS = {
  Jan: 'mon.jan', Feb: 'mon.feb', Mar: 'mon.mar', Apr: 'mon.apr',
  May: 'mon.may', Jun: 'mon.jun', Jul: 'mon.jul', Aug: 'mon.aug',
  Sep: 'mon.sep', Oct: 'mon.oct', Nov: 'mon.nov', Dec: 'mon.dec',
};

export function chartLabel(name, t) {
  const key = NAME_KEYS[name];
  return key ? t(key) : name;
}

export function monthLabel(month, t) {
  const key = MONTH_KEYS[month];
  return key ? t(key) : month;
}

// Returns a copy of rows with the given field localized through chartLabel.
export function localizeName(rows, field, t) {
  return rows.map((r) => ({ ...r, [field]: chartLabel(r[field], t) }));
}

// Returns a copy of rows with the given field localized through monthLabel.
export function localizeMonths(rows, field, t) {
  return rows.map((r) => ({ ...r, [field]: monthLabel(r[field], t) }));
}
