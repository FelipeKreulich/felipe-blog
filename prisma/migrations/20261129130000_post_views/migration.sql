-- CreateTable
CREATE TABLE "PostViewDay" (
    "postId" TEXT NOT NULL,
    "day" DATE NOT NULL,
    "count" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "PostViewDay_pkey" PRIMARY KEY ("postId","day")
);

-- CreateIndex
CREATE INDEX "PostViewDay_day_idx" ON "PostViewDay"("day");

-- AddForeignKey
ALTER TABLE "PostViewDay" ADD CONSTRAINT "PostViewDay_postId_fkey" FOREIGN KEY ("postId") REFERENCES "Post"("id") ON DELETE CASCADE ON UPDATE CASCADE;

