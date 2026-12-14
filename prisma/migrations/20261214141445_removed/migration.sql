/*
  Warnings:

  - You are about to drop the column `moderatorName` on the `Infraction` table. All the data in the column will be lost.
  - You are about to drop the column `username` on the `Infraction` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Infraction" DROP COLUMN "moderatorName",
DROP COLUMN "username";
