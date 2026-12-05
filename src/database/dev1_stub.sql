CREATE DATABASE IF NOT EXISTS gbv_platform CHARACTER SET utf8mb4;
USE gbv_platform;

CREATE TABLE IF NOT EXISTS organizations (
  id CHAR(36) PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  organization_type VARCHAR(100) NOT NULL,
  address VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
  id CHAR(36) PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin','provider') NOT NULL,
  organization_id CHAR(36) NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (organization_id) REFERENCES organizations(id)
);

CREATE TABLE IF NOT EXISTS assistance_requests (
  id CHAR(36) PRIMARY KEY,
  reference_code_hash CHAR(64) NOT NULL UNIQUE,
  support_category VARCHAR(50) NOT NULL,
  description TEXT,
  preferred_language VARCHAR(20),
  optional_location VARCHAR(255),
  urgency ENUM('low','medium','high') NOT NULL DEFAULT 'medium',
  status ENUM('submitted','referred','in_progress','completed') NOT NULL DEFAULT 'submitted',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NULL,
  action VARCHAR(100) NOT NULL,
  resource_type VARCHAR(50) NOT NULL,
  resource_id CHAR(36) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
