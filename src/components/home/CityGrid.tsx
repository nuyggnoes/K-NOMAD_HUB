import { CityCard } from "./CityCard";
import type { City } from "@/types/city";

interface CityGridProps {
  cities: City[];
}

export function CityGrid({ cities }: CityGridProps) {
  return (
    <section className="py-12">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <div className="mb-8 text-center">
          <h2 className="mb-2 text-2xl font-bold sm:text-3xl">도시 리스트</h2>
          <p className="text-muted-foreground">
            디지털 노마드들이 가장 사랑하는 한국의 도시들
          </p>
        </div>

        {/* City Cards Grid */}
        {cities.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {cities.map((city) => (
              <CityCard key={city.id} city={city} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="mb-2 text-lg font-medium text-muted-foreground">
              조건에 맞는 도시가 없습니다
            </p>
            <p className="text-sm text-muted-foreground">
              필터 조건을 변경해 보세요
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
