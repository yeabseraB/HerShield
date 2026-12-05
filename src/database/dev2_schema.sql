USE gbv_platform;

CREATE TABLE IF NOT EXISTS providers (
  id CHAR(36) PRIMARY KEY,
  organization_id CHAR(36) NOT NULL,
  service_category ENUM('healthcare','legal','psychological','protection') NOT NULL,
  description TEXT NOT NULL,
  latitude DECIMAL(9,6) NOT NULL,
  longitude DECIMAL(9,6) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  availability ENUM('available','limited','unavailable') NOT NULL DEFAULT 'available',
  verification_status ENUM('pending','verified','rejected','suspended') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (organization_id) REFERENCES organizations(id),
  INDEX idx_providers_category (service_category),
  INDEX idx_providers_verification (verification_status)
);

CREATE TABLE IF NOT EXISTS consents (
  id CHAR(36) PRIMARY KEY,
  assistance_request_id CHAR(36) NOT NULL,
  consent_type ENUM('referral','contact','data_sharing') NOT NULL,
  granted TINYINT(1) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  revoked_at TIMESTAMP NULL,
  FOREIGN KEY (assistance_request_id) REFERENCES assistance_requests(id),
  INDEX idx_consents_lookup (assistance_request_id, consent_type)
);

CREATE TABLE IF NOT EXISTS referrals (
  id CHAR(36) PRIMARY KEY,
  assistance_request_id CHAR(36) NOT NULL,
  provider_id CHAR(36) NOT NULL,
  assigned_by CHAR(36) NOT NULL,
  status ENUM('pending','accepted','in_progress','completed','declined','cancelled')
    NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (assistance_request_id) REFERENCES assistance_requests(id),
  FOREIGN KEY (provider_id) REFERENCES providers(id),
  FOREIGN KEY (assigned_by) REFERENCES users(id),
  INDEX idx_referrals_request (assistance_request_id),
  INDEX idx_referrals_provider (provider_id, status)
);

CREATE TABLE IF NOT EXISTS referral_updates (
  id CHAR(36) PRIMARY KEY,
  referral_id CHAR(36) NOT NULL,
  status ENUM('pending','accepted','in_progress','completed','declined','cancelled') NOT NULL,
  update_note VARCHAR(500) NULL,
  updated_by CHAR(36) NULL,            -- NULL = system / survivor action
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (referral_id) REFERENCES referrals(id),
  FOREIGN KEY (updated_by) REFERENCES users(id),
  INDEX idx_updates_referral (referral_id, created_at)
);
