BEGIN;
SET LOCAL lock_timeout = '5s';
ALTER TABLE "Job"
    ALTER COLUMN "salaryMin" TYPE DOUBLE PRECISION,
    ALTER COLUMN "salaryMax" TYPE DOUBLE PRECISION,
    ADD COLUMN "companyDescription" TEXT,
    ADD COLUMN "schedule" TEXT,
    ADD COLUMN "payDetails" TEXT,
    ADD COLUMN "benefitDetails" TEXT,
    ADD COLUMN "applyPhone" TEXT;
COMMIT;
