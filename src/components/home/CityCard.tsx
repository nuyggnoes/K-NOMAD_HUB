"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CityWithVotes } from "@/types/database";

type VoteType = "like" | "dislike";

interface CityCardProps {
  city: CityWithVotes;
  userVote?: VoteType;
  onVote: (cityId: string, voteType: VoteType) => void;
}

export function CityCard({ city, userVote, onVote }: CityCardProps) {
  const handleVote = (e: React.MouseEvent, voteType: VoteType) => {
    e.preventDefault();
    e.stopPropagation();

    if (!city.id) return;
    onVote(city.id, voteType);
  };

  return (
    <Link href={`/city/${city.id}`}>
      <Card className="stagger-item group overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        {/* Image Section */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-100 to-cyan-100 text-6xl">
            {city.emoji}
          </div>
        </div>

        <CardContent className="p-4">
          {/* City Name & Province */}
          <div className="mb-3">
            <h3 className="text-lg font-bold">{city.name}</h3>
            <p className="text-sm text-muted-foreground">{city.province}</p>
          </div>

          {/* City Info - Key Value */}
          <div className="mb-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">예산</span>
              <span className="font-medium">{city.budget}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">지역</span>
              <span className="font-medium">{city.region}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">환경</span>
              <span className="font-medium">
                {city.environment?.join(", ")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">최고 계절</span>
              <span className="font-medium">
                {city.best_season?.join(", ")}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Button
                variant={userVote === "like" ? "default" : "outline"}
                size="icon"
                onClick={(e) => handleVote(e, "like")}
                className={cn(
                  "transition-colors",
                  userVote === "like" &&
                    "bg-blue-500 hover:bg-blue-600 text-white border-blue-500"
                )}
              >
                <ThumbsUp className="h-4 w-4" />
              </Button>
              <span
                className={cn(
                  "text-sm",
                  userVote === "like"
                    ? "font-medium text-blue-500"
                    : "text-muted-foreground"
                )}
              >
                {city.likes ?? 0}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant={userVote === "dislike" ? "default" : "outline"}
                size="icon"
                onClick={(e) => handleVote(e, "dislike")}
                className={cn(
                  "transition-colors",
                  userVote === "dislike" &&
                    "bg-red-500 hover:bg-red-600 text-white border-red-500"
                )}
              >
                <ThumbsDown className="h-4 w-4" />
              </Button>
              <span
                className={cn(
                  "text-sm",
                  userVote === "dislike"
                    ? "font-medium text-red-500"
                    : "text-muted-foreground"
                )}
              >
                {city.dislikes ?? 0}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
