"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThumbsUp, ThumbsDown } from "lucide-react";

interface CityActionsProps {
  initialLikes: number;
  initialDislikes: number;
}

export function CityActions({ initialLikes, initialDislikes }: CityActionsProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [dislikes, setDislikes] = useState(initialDislikes);
  const [userAction, setUserAction] = useState<"like" | "dislike" | null>(null);

  const handleLike = () => {
    if (userAction === "like") {
      setLikes((prev) => prev - 1);
      setUserAction(null);
    } else {
      if (userAction === "dislike") {
        setDislikes((prev) => prev - 1);
      }
      setLikes((prev) => prev + 1);
      setUserAction("like");
    }
  };

  const handleDislike = () => {
    if (userAction === "dislike") {
      setDislikes((prev) => prev - 1);
      setUserAction(null);
    } else {
      if (userAction === "like") {
        setLikes((prev) => prev - 1);
      }
      setDislikes((prev) => prev + 1);
      setUserAction("dislike");
    }
  };

  return (
    <Card>
      <CardContent className="flex items-center justify-center gap-6 py-6">
        <Button
          variant={userAction === "like" ? "default" : "outline"}
          size="lg"
          className="gap-2"
          onClick={handleLike}
        >
          <ThumbsUp className="h-5 w-5" />
          <span className="font-semibold">{likes}</span>
        </Button>

        <Button
          variant={userAction === "dislike" ? "destructive" : "outline"}
          size="lg"
          className="gap-2"
          onClick={handleDislike}
        >
          <ThumbsDown className="h-5 w-5" />
          <span className="font-semibold">{dislikes}</span>
        </Button>
      </CardContent>
    </Card>
  );
}
