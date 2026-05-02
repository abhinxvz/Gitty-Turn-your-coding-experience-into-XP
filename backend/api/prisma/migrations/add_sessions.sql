-- CreateTable
CREATE TABLE "sessions" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "startTime" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endTime" TIMESTAMP(3),
    "totalActiveTime" INTEGER NOT NULL DEFAULT 0,
    "idleTime" INTEGER NOT NULL DEFAULT 0,
    "peakFocusStart" TIMESTAMP(3),
    "peakFocusEnd" TIMESTAMP(3),
    "peakFocusDuration" INTEGER NOT NULL DEFAULT 0,
    "errorsFaced" INTEGER NOT NULL DEFAULT 0,
    "errorsFixed" INTEGER NOT NULL DEFAULT 0,
    "fastestFixTime" INTEGER,
    "longestStuckTime" INTEGER NOT NULL DEFAULT 0,
    "mostEditedFile" TEXT,
    "mostEditedFileCount" INTEGER NOT NULL DEFAULT 0,
    "productivityScore" INTEGER NOT NULL DEFAULT 0,
    "totalXpEarned" INTEGER NOT NULL DEFAULT 0,
    "totalLinesAdded" INTEGER NOT NULL DEFAULT 0,
    "totalLinesDeleted" INTEGER NOT NULL DEFAULT 0,
    "filesEditedCount" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "sessions_pkey" PRIMARY KEY ("id")
);

-- AlterTable
ALTER TABLE "activities" ADD COLUMN "sessionId" TEXT;

-- CreateIndex
CREATE INDEX "sessions_userId_idx" ON "sessions"("userId");

-- CreateIndex
CREATE INDEX "sessions_startTime_idx" ON "sessions"("startTime");

-- CreateIndex
CREATE INDEX "activities_sessionId_idx" ON "activities"("sessionId");

-- AddForeignKey
ALTER TABLE "activities" ADD CONSTRAINT "activities_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "sessions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
