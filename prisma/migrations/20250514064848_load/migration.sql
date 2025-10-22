-- CreateEnum
CREATE TYPE "Role" AS ENUM ('admin', 'superadmin', 'user');

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "role" "Role" NOT NULL DEFAULT 'user';
