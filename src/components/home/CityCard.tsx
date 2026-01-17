import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import type { City } from "@/types/city";

interface CityCardProps {
  city: City;
}

export function CityCard({ city }: CityCardProps) {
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
            <span className="font-medium">{city.environment.join(", ")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">최고 계절</span>
            <span className="font-medium">{city.bestSeason.join(", ")}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon">
              <ThumbsUp className="h-4 w-4" />
            </Button>
            <span className="text-sm text-muted-foreground">{city.likes}</span>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="outline" size="icon">
              <ThumbsDown className="h-4 w-4" />
            </Button>
            <span className="text-sm text-muted-foreground">{city.dislikes}</span>
          </div>
        </div>
      </CardContent>
    </Card>
    </Link>
  );
}
