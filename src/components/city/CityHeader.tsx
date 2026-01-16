import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { City } from "@/types/city";

interface CityHeaderProps {
  city: City;
}

export function CityHeader({ city }: CityHeaderProps) {
  return (
    <div className="space-y-4">
      <Link href="/">
        <Button variant="ghost" size="sm" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          돌아가기
        </Button>
      </Link>

      <div className="flex items-center gap-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-100 to-cyan-100 text-5xl">
          {city.emoji}
        </div>
        <div>
          <h1 className="text-3xl font-bold">{city.name}</h1>
          <p className="text-lg text-muted-foreground">{city.province}</p>
        </div>
      </div>
    </div>
  );
}
