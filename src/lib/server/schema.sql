-- ─────────────────────────────────────────────────────────────────────
--  aws-cloud — Initial Database Schema
--  Run this against your Azure SQL Database once after provisioning.
--  Azure Portal → SQL databases → sqldb-aws-cloud → Query editor
-- ─────────────────────────────────────────────────────────────────────

-- Deployment log: tracks every release for the dashboard
CREATE TABLE IF NOT EXISTS DeploymentLog (
    id          INT           IDENTITY(1,1) PRIMARY KEY,
    version     NVARCHAR(50)  NOT NULL,
    environment NVARCHAR(20)  NOT NULL DEFAULT 'production',
    deployed_by NVARCHAR(100) NOT NULL DEFAULT 'github-actions',
    deployed_at DATETIME2     NOT NULL DEFAULT SYSUTCDATETIME(),
    commit_sha  NVARCHAR(40)  NULL,
    notes       NVARCHAR(500) NULL
);

-- App config: key-value store for runtime feature flags / settings
CREATE TABLE IF NOT EXISTS AppConfig (
    config_key   NVARCHAR(100) PRIMARY KEY,
    config_value NVARCHAR(MAX) NOT NULL,
    updated_at   DATETIME2     NOT NULL DEFAULT SYSUTCDATETIME()
);

-- Seed initial config values
INSERT INTO AppConfig (config_key, config_value) VALUES
    ('maintenance_mode', 'false'),
    ('feature_dashboard', 'true'),
    ('app_version', '0.0.1');
