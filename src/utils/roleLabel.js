// Maps role identifiers stored in English to translation keys.
const ROLE_KEYS = {
  Administrator: 'role.administrator',
  'Organization Coordinator': 'role.coordinator',
  'Service Provider': 'role.provider',
};

export function roleLabel(role, t) {
  const key = ROLE_KEYS[role];
  return key ? t(key) : role;
}
