-- AlterTable
ALTER TABLE "documents" ADD COLUMN "analysis_notes" TEXT;
ALTER TABLE "documents" ADD COLUMN "coverage_status" TEXT;
ALTER TABLE "documents" ADD COLUMN "last_analyzed_at" DATETIME;
