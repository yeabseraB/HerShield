// Creates SYNTHETIC demo data and prints tokens so you can test without Dev 1's login.
// Run: npm run seed
import 'dotenv/config';
import crypto from 'crypto';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { pool } from '../src/config/db.js';
import { generateReferenceCode } from '../src/utils/referenceCode.js';

const uid = () => crypto.randomUUID();
const tag = Date.now();
const sign = (u) => jwt.sign(
  { id: u.id, role: u.role, organization_id: u.org }, process.env.JWT_SECRET,
  { algorithm: 'HS256', expiresIn: '8h' }
);

const orgId = uid();
await pool.execute(
  `INSERT INTO organizations (id, name, organization_type, address) VALUES (?,?,?,?)`,
  [orgId, `DEMO Health Clinic ${tag}`, 'clinic', 'Demo address, Addis Ababa']
);

const hash = await bcrypt.hash('Password123!', 10);
const admin = { id: uid(), role: 'admin', org: null };
const prov = { id: uid(), role: 'provider', org: orgId };
await pool.execute(
  `INSERT INTO users (id, full_name, email, password_hash, role, organization_id) VALUES (?,?,?,?,?,?)`,
  [admin.id, 'Demo Admin', `admin${tag}@demo.test`, hash, 'admin', null]);
await pool.execute(
  `INSERT INTO users (id, full_name, email, password_hash, role, organization_id) VALUES (?,?,?,?,?,?)`,
  [prov.id, 'Demo Provider', `provider${tag}@demo.test`, hash, 'provider', orgId]);

const providerId = uid();
await pool.execute(
  `INSERT INTO providers (id, organization_id, service_category, description, latitude, longitude, phone, availability, verification_status)
   VALUES (?,?,?,?,?,?,?,?,?)`,
  [providerId, orgId, 'healthcare', 'DEMO DATA: clinical care for survivors', 9.03, 38.74, '+251911000000', 'available', 'verified']);

const { code, hash: codeHash } = generateReferenceCode();
const requestId = uid();
await pool.execute(
  `INSERT INTO assistance_requests (id, reference_code_hash, support_category, description, preferred_language, urgency)
   VALUES (?,?,?,?,?,?)`,
  [requestId, codeHash, 'healthcare', 'DEMO DATA: synthetic request', 'en', 'medium']);
await pool.execute(
  `INSERT INTO consents (id, assistance_request_id, consent_type, granted) VALUES (?,?,?,1)`,
  [uid(), requestId, 'referral']);

console.log('\nSeeded SYNTHETIC demo data\n');
console.log('request_id        :', requestId);
console.log('provider_id       :', providerId);
console.log('reference_code    :', code);
console.log('ADMIN_TOKEN       :', sign(admin));
console.log('PROVIDER_TOKEN    :', sign(prov), '\n');
await pool.end();
