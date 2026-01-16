import { Heart, Users } from "lucide-react";
import { mockStats } from "@/data/mock-cities";

export function SocialProof() {
  return (
    <section className="border-b bg-muted/30 py-6">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="flex flex-wrap items-center justify-center gap-4 text-center text-sm sm:text-base">
          {/* Members Count */}
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <span className="font-semibold text-foreground">
              {mockStats.totalMembers.toLocaleString()}명
            </span>
            <span className="text-muted-foreground">회원</span>
          </div>

          <span className="text-muted-foreground">•</span>

          {/* Total Likes */}
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 fill-red-400 text-red-400" />
            <span className="font-semibold text-foreground">
              {mockStats.totalLikes.toLocaleString()}개
            </span>
            <span className="text-muted-foreground">좋아요</span>
          </div>

          <span className="text-muted-foreground">•</span>

          <span className="text-muted-foreground">
            한국 노마드들이 가장 신뢰하는 플랫폼
          </span>
        </div>
      </div>
    </section>
  );
}
