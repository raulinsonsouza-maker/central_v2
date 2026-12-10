-- AlterTable
ALTER TABLE "FatoMidiaDiario" ADD COLUMN IF NOT EXISTS "completeRegistrations" INTEGER NOT NULL DEFAULT 0;
