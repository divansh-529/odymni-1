-- CreateTable
CREATE TABLE "tenants" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "tenant_type" TEXT NOT NULL,
    "plan" TEXT,
    "status" TEXT NOT NULL DEFAULT 'active',
    "region" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "tenant_connections" (
    "tenant_id" TEXT NOT NULL PRIMARY KEY,
    "db_mode" TEXT NOT NULL,
    "db_host" TEXT,
    "db_name" TEXT,
    "secret_reference" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "tenant_connections_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "users" (
    "user_id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "password_hash" TEXT,
    "role" TEXT NOT NULL,
    "tenant_id" TEXT,
    "is_internal" BOOLEAN NOT NULL DEFAULT false,
    "status" TEXT NOT NULL DEFAULT 'active',
    "cognito_sub" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_login_at" DATETIME,
    CONSTRAINT "users_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "audit_logs" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "action" TEXT NOT NULL,
    "tenant_id" TEXT,
    "actor_user_id" TEXT,
    "metadata" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "audit_logs_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "audit_logs_actor_user_id_fkey" FOREIGN KEY ("actor_user_id") REFERENCES "users" ("user_id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "regulations" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "reg_code" TEXT NOT NULL,
    "reg_name" TEXT NOT NULL,
    "reg_version" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'draft',
    "source_url" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "requirements" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "regulation_id" TEXT NOT NULL,
    "auto_number" INTEGER NOT NULL,
    "req_key" TEXT NOT NULL,
    "source_ref" TEXT,
    "title" TEXT,
    "requirement_text" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'active',
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "requirements_regulation_id_fkey" FOREIGN KEY ("regulation_id") REFERENCES "regulations" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "regulation_countries" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "regulation_id" TEXT NOT NULL,
    "country_code" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "regulation_countries_regulation_id_fkey" FOREIGN KEY ("regulation_id") REFERENCES "regulations" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "workstreams" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "requirement_workstreams" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "requirement_id" TEXT NOT NULL,
    "workstream_id" TEXT NOT NULL,
    "mapping_type" TEXT NOT NULL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "requirement_workstreams_requirement_id_fkey" FOREIGN KEY ("requirement_id") REFERENCES "requirements" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "requirement_workstreams_workstream_id_fkey" FOREIGN KEY ("workstream_id") REFERENCES "workstreams" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "documents" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "tenant_id" TEXT NOT NULL,
    "folder_name" TEXT,
    "folder_url" TEXT,
    "file_name" TEXT NOT NULL,
    "file_id" TEXT,
    "mime_type" TEXT,
    "doc_type" TEXT,
    "workstream_1" TEXT,
    "workstream_2" TEXT,
    "version" TEXT,
    "effective_since" TEXT,
    "next_review" TEXT,
    "approved_by" TEXT,
    "reviewed_by" TEXT,
    "responsible_team" TEXT,
    "status" TEXT,
    "alert" TEXT,
    "escalation_email" TEXT,
    "last_checked_on" TEXT,
    "evidence_category" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL,
    CONSTRAINT "documents_tenant_id_fkey" FOREIGN KEY ("tenant_id") REFERENCES "tenants" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "tenants_name_key" ON "tenants"("name");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_cognito_sub_key" ON "users"("cognito_sub");

-- CreateIndex
CREATE UNIQUE INDEX "regulations_reg_code_reg_version_key" ON "regulations"("reg_code", "reg_version");

-- CreateIndex
CREATE UNIQUE INDEX "requirements_req_key_key" ON "requirements"("req_key");

-- CreateIndex
CREATE UNIQUE INDEX "requirements_regulation_id_auto_number_key" ON "requirements"("regulation_id", "auto_number");

-- CreateIndex
CREATE UNIQUE INDEX "regulation_countries_regulation_id_country_code_key" ON "regulation_countries"("regulation_id", "country_code");

-- CreateIndex
CREATE UNIQUE INDEX "workstreams_code_key" ON "workstreams"("code");

-- CreateIndex
CREATE UNIQUE INDEX "requirement_workstreams_requirement_id_workstream_id_key" ON "requirement_workstreams"("requirement_id", "workstream_id");
