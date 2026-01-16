import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wallet, MapPin, Trees, Sun } from "lucide-react";
import type { City } from "@/types/city";

interface CityInfoProps {
  city: City;
}

export function CityInfo({ city }: CityInfoProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">도시 정보</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start gap-3">
          <Wallet className="mt-0.5 h-5 w-5 text-muted-foreground" />
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">월 예산</p>
            <p className="font-medium">{city.budget}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-5 w-5 text-muted-foreground" />
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">지역</p>
            <p className="font-medium">{city.region}</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Trees className="mt-0.5 h-5 w-5 text-muted-foreground" />
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">환경</p>
            <div className="mt-1 flex flex-wrap gap-1">
              {city.environment.map((env) => (
                <Badge key={env} variant="secondary">
                  {env}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Sun className="mt-0.5 h-5 w-5 text-muted-foreground" />
          <div className="flex-1">
            <p className="text-sm text-muted-foreground">추천 계절</p>
            <div className="mt-1 flex flex-wrap gap-1">
              {city.bestSeason.map((season) => (
                <Badge key={season} variant="outline">
                  {season}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
