/*
  Warnings:

  - You are about to drop the column `amount` on the `Payment` table. All the data in the column will be lost.
  - You are about to drop the column `providerId` on the `Payment` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[polarId]` on the table `Payment` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "public"."Payment_providerId_key";

-- AlterTable
ALTER TABLE "public"."Payment" DROP COLUMN "amount",
DROP COLUMN "providerId",
ADD COLUMN     "polarId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Payment_polarId_key" ON "public"."Payment"("polarId");
